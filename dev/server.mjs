/**
 * Local development server for the M-CUBE CMMS Cloudflare build.
 *
 * It imports the real Worker (src/index.js) and hands it a fake `env`:
 *
 *   env.STATE_BUCKET  → a disk-backed R2 stand-in in .devdata/r2/
 *   env.ASSETS        → the files in public/
 *   env.SESSION_SECRET→ generated once in .devdata/secret
 *
 * So `npm run dev` exercises the exact same routing, auth, merge and file code
 * that `wrangler deploy` will run — nothing is re-implemented for development.
 *
 *   node dev/server.mjs [--port 8787] [--reset]
 */

import fs from 'node:fs';
import fsp from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import crypto from 'node:crypto';
import { Readable } from 'node:stream';
import { fileURLToPath } from 'node:url';

import worker from '../src/index.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.join(root, '.devdata');
const r2Dir = path.join(dataDir, 'r2');
const publicDir = path.join(root, 'public');

const args = process.argv.slice(2);
const portArg = args.indexOf('--port');
const PORT = Number(portArg >= 0 ? args[portArg + 1] : process.env.PORT || 8787);
const RESET = args.includes('--reset');
const VERBOSE = args.includes('--verbose') || process.env.VERBOSE === '1';
const started = Date.now();

if (RESET) {
  fs.rmSync(r2Dir, { recursive: true, force: true });
  console.log('· dev storage wiped (.devdata/r2)');
}

fs.mkdirSync(r2Dir, { recursive: true });

/* --------------------------------------------------------------- R2 stand-in */

const CONTENT_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

const md5 = (buf) => crypto.createHash('md5').update(buf).digest('hex');

async function readBody(value) {
  if (value == null) return Buffer.alloc(0);
  if (typeof value === 'string') return Buffer.from(value);
  if (Buffer.isBuffer(value)) return value;
  if (value instanceof ArrayBuffer) return Buffer.from(value);
  if (ArrayBuffer.isView(value)) return Buffer.from(value.buffer, value.byteOffset, value.byteLength);
  if (typeof value.arrayBuffer === 'function') return Buffer.from(await value.arrayBuffer());
  if (typeof value.getReader === 'function') {
    const chunks = [];
    const reader = value.getReader();
    for (;;) {
      const { done, value: chunk } = await reader.read();
      if (done) break;
      chunks.push(Buffer.from(chunk));
    }
    return Buffer.concat(chunks);
  }
  throw new Error('Unsupported R2 put() body');
}

function parseRangeHeader(header) {
  // `range` is passed as the request Headers object, exactly like the R2 binding
  const value = typeof header === 'string' ? header : header && typeof header.get === 'function' ? header.get('Range') : null;
  if (!value) return null;
  const m = /^bytes=(\d*)-(\d*)$/.exec(value.trim());
  if (!m) return null;
  const [, startRaw, endRaw] = m;
  if (startRaw === '' && endRaw === '') return null;
  return { start: startRaw === '' ? null : Number(startRaw), end: endRaw === '' ? null : Number(endRaw) };
}

class DiskObject {
  constructor({ key, buffer, meta }) {
    this.key = key;
    this.size = buffer.length;
    this.etag = meta.etag;
    this.httpEtag = `"${meta.etag}"`;
    this.uploaded = new Date(meta.uploaded);
    this.httpMetadata = meta.httpMetadata || {};
    this.customMetadata = meta.customMetadata || {};
    this.range = undefined;
    this._buffer = buffer;
  }
  get body() {
    return new ReadableStream({
      start: (controller) => {
        controller.enqueue(new Uint8Array(this._buffer));
        controller.close();
      },
    });
  }
  async arrayBuffer() {
    return this._buffer.buffer.slice(this._buffer.byteOffset, this._buffer.byteOffset + this._buffer.byteLength);
  }
  async text() {
    return this._buffer.toString('utf8');
  }
}

class DiskR2Bucket {
  constructor(dir) {
    this.dir = dir;
  }
  pathFor(key) {
    const safe = key.split('/').map((p) => encodeURIComponent(p)).join('/');
    return path.join(this.dir, safe);
  }
  async get(key, opts = {}) {
    const file = this.pathFor(key);
    let buffer;
    let meta;
    try {
      buffer = await fsp.readFile(file);
      meta = JSON.parse(await fsp.readFile(`${file}.meta.json`, 'utf8'));
    } catch {
      return null;
    }
    const obj = new DiskObject({ key, buffer, meta });
    const range = parseRangeHeader(opts && opts.range);
    if (range) {
      const start = range.start ?? Math.max(0, buffer.length - (range.end ?? 0));
      const end = range.end ?? buffer.length - 1;
      if (start >= buffer.length) return null;
      const slice = buffer.subarray(start, Math.min(end, buffer.length - 1) + 1);
      const part = new DiskObject({ key, buffer: slice, meta });
      part.range = { offset: start, length: slice.length };
      part.size = buffer.length;
      return part;
    }
    return obj;
  }
  async head(key) {
    const obj = await this.get(key);
    if (!obj) return null;
    return { ...obj, body: undefined };
  }
  /**
   * R2 makes a single-key conditional put atomic. This stand-in serialises writes
   * per key and swaps the file in with a rename, so local development cannot show
   * merge races that the real bucket would not have.
   */
  async put(key, value, opts = {}) {
    return this.withLock(key, async () => {
      const file = this.pathFor(key);
      await fsp.mkdir(path.dirname(file), { recursive: true });
      if (opts && opts.onlyIf && opts.onlyIf.etagMatches) {
        try {
          const current = JSON.parse(await fsp.readFile(`${file}.meta.json`, 'utf8'));
          if (current.etag !== opts.onlyIf.etagMatches) return null; // precondition failed
        } catch {
          return null; // asked to match an etag but no object exists
        }
      }
      const buffer = await readBody(value);
      const meta = {
        etag: md5(buffer),
        uploaded: Date.now(),
        httpMetadata: opts.httpMetadata || {},
        customMetadata: opts.customMetadata || {},
      };
      const tmpData = `${file}.${process.pid}.${Math.random().toString(36).slice(2)}.tmp`;
      const tmpMeta = `${tmpData}.meta.json`;
      await fsp.writeFile(tmpData, buffer);
      await fsp.writeFile(tmpMeta, JSON.stringify(meta));
      await fsp.rename(tmpData, file);
      await fsp.rename(tmpMeta, `${file}.meta.json`);
      return new DiskObject({ key, buffer, meta });
    });
  }
  withLock(key, fn) {
    if (!this.locks) this.locks = new Map();
    const previous = this.locks.get(key) || Promise.resolve();
    const next = previous.then(fn, fn);
    this.locks.set(key, next.then(() => {}, () => {}));
    return next;
  }
  async delete(key) {
    const file = this.pathFor(key);
    await fsp.rm(file, { force: true });
    await fsp.rm(`${file}.meta.json`, { force: true });
  }
  async list(opts = {}) {
    const prefix = opts.prefix || '';
    const limit = opts.limit || 1000;
    const objects = [];
    const walk = async (dir) => {
      let entries = [];
      try {
        entries = await fsp.readdir(dir, { withFileTypes: true });
      } catch {
        return;
      }
      for (const entry of entries) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          await walk(full);
          continue;
        }
        if (entry.name.endsWith('.meta.json')) continue;
        const key = path.relative(this.dir, full).split(path.sep).map(decodeURIComponent).join('/');
        if (!key.startsWith(prefix)) continue;
        const stat = await fsp.stat(full);
        const meta = JSON.parse(await fsp.readFile(`${full}.meta.json`, 'utf8').catch(() => '{"etag":""}'));
        objects.push({ key, size: stat.size, uploaded: new Date(stat.mtimeMs), etag: meta.etag });
      }
    };
    await walk(this.dir);
    objects.sort((a, b) => (a.key < b.key ? -1 : 1));
    return { objects: objects.slice(0, limit), truncated: objects.length > limit, cursor: undefined };
  }
}

/* -------------------------------------------------------------- ASSETS stand-in */

const assets = {
  async fetch(request) {
    const url = new URL(request.url);
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === '/' || pathname === '') pathname = '/index.html';

    const candidate = path.join(publicDir, pathname);
    const insidePublic = candidate.startsWith(publicDir);

    let file = insidePublic && fs.existsSync(candidate) && fs.statSync(candidate).isFile() ? candidate : null;
    if (!file) {
      // single-page-app behaviour, same as wrangler's not_found_handling
      file = path.join(publicDir, 'index.html');
    }
    const buffer = await fsp.readFile(file);
    const type = CONTENT_TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream';
    return new Response(buffer, { status: 200, headers: { 'Content-Type': type, 'Content-Length': String(buffer.length) } });
  },
};

/* ------------------------------------------------------------------- env */

function secret() {
  const file = path.join(dataDir, 'secret');
  if (fs.existsSync(file)) return fs.readFileSync(file, 'utf8').trim();
  const value = crypto.randomBytes(32).toString('base64url');
  fs.writeFileSync(file, value + '\n');
  console.log('· generated .devdata/secret (SESSION_SECRET)');
  return value;
}

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'M-Cube@2026';

const env = {
  STATE_BUCKET: new DiskR2Bucket(r2Dir),
  ASSETS: assets,
  SESSION_SECRET: secret(),
  ADMIN_USERNAME,
  ADMIN_PASSWORD,
  ADMIN_NAME: process.env.ADMIN_NAME || 'Workspace Administrator',
  ADMIN_STAFF: process.env.ADMIN_STAFF || 'weiming.tan',
  ADMIN_MUST_CHANGE: process.env.ADMIN_MUST_CHANGE || '0', // dev: sign straight in
  // same value as wrangler.jsonc, so what you test locally is what the free plan runs
  PBKDF2_ITERATIONS: process.env.PBKDF2_ITERATIONS || '10000',
  WORKSPACE_ID: process.env.WORKSPACE_ID || 'default',
  // AUTH_MODE=access simulates Cloudflare Access: send the identity header yourself,
  //   curl -H 'Cf-Access-Authenticated-User-Email: you@example.com' …
  AUTH_MODE: process.env.AUTH_MODE || 'password',
  ADMIN_EMAILS: process.env.ADMIN_EMAILS || '',
};

/* ------------------------------------------------------------------ server */

const server = http.createServer(async (req, res) => {
  const host = req.headers.host || `localhost:${PORT}`;
  const url = `http://${host}${req.url}`;
  const pathname = new URL(url).pathname;

  /* Mirror the production routing (`run_worker_first: ["/", "/api/*"]`): the Worker
     only sees the app shell and the API, everything else is served straight from the
     asset layer. Keeping this faithful means the local run cannot hide a routing bug. */
  if (pathname !== '/' && !pathname.startsWith('/api/')) {
    const asset = await assets.fetch(new Request(url, { method: req.method }));
    const buffer = Buffer.from(await asset.arrayBuffer());
    const headers = {};
    asset.headers.forEach((v, k) => { headers[k] = v; });
    res.writeHead(asset.status, headers);
    res.end(req.method === 'HEAD' ? undefined : buffer);
    return;
  }

  let body;
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    body = Readable.toWeb(req);
  }

  let response;
  try {
    const request = new Request(url, { method: req.method, headers: req.headers, body, duplex: 'half' });
    response = await worker.fetch(request, env, { waitUntil() {}, passThroughOnException() {} });
  } catch (err) {
    console.error('dev server error:', err);
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end('Dev server error: ' + (err && err.message));
    return;
  }

  if (VERBOSE) {
    const ms = Date.now() - started;
    console.log(`  ${String(response.status).padEnd(3)} ${req.method.padEnd(4)} ${req.url}  ${req.headers['content-length'] || '-'}B  ${req.headers['content-type'] || ''}`);
  }

  const headers = {};
  response.headers.forEach((value, key) => {
    headers[key] = value;
  });
  // NOTE: the Content-Security-Policy is kept, exactly as production sends it — if a
  // future change to the app needs a new source, it must fail here first, not in prod.
  res.writeHead(response.status, headers);

  if (!response.body) {
    res.end();
    return;
  }
  const nodeStream = Readable.fromWeb(response.body);
  nodeStream.pipe(res);
  nodeStream.on('error', () => res.end());
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`\n  M-CUBE CMMS (Cloudflare build, local)`);
  console.log(`  http://localhost:${PORT}`);
  console.log(`  storage: .devdata/r2   (disk stand-in for the R2 binding)`);
  console.log(`  sign in: ${ADMIN_USERNAME} / ${ADMIN_PASSWORD}${env.ADMIN_MUST_CHANGE === '1' ? '  (password change required)' : ''}`);
  console.log(`  admin API: POST /api/admin/users (see README)\n`);
});
