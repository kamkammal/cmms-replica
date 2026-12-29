/**
 * The shared workspace snapshot, stored as one gzipped object in R2.
 *
 * WHY THIS SHAPE
 * The plugin persisted the whole data model as "deltas": a map of
 * `containerName → JSON string` holding only the containers that differ from the
 * shipped demo data (`mcube-cmms:state:v1` in localStorage). That shape is a very
 * good fit for object storage, so the site keeps it verbatim and swaps the
 * storage underneath:
 *
 *     workspaces/<workspace>/state.json.gz
 *     { version, at, updatedBy, d: { <container>: "<json>" }, meta: { <container>: { at, by } } }
 *
 * R2 has no transactions, so writes are merged per container and guarded with a
 * conditional put (`onlyIf.etagMatches`). Two people editing different screens at
 * the same time both keep their change; the same container is last-write-wins.
 * The client sends the version it last saw, and gets told when it was stale.
 */

import { fail, gunzip, gzip, json, readJson } from './util.js';

const MAX_KEYS = 4000;
const MAX_BODY_BYTES = 32 * 1024 * 1024;

export function stateKey(workspace = 'default') {
  return `workspaces/${workspace}/state.json.gz`;
}

function emptyState() {
  return { version: 0, at: 0, updatedBy: null, d: {}, meta: {} };
}

async function readStateObject(env, workspace) {
  const key = stateKey(workspace);
  const obj = await env.STATE_BUCKET.get(key);
  if (!obj) return { state: emptyState(), etag: null, key };
  const buffer = await obj.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let text;
  if (bytes.length > 2 && bytes[0] === 0x1f && bytes[1] === 0x8b) {
    try {
      text = await gunzip(buffer);
    } catch {
      text = new TextDecoder().decode(bytes);
    }
  } else {
    text = new TextDecoder().decode(bytes);
  }
  let state;
  try {
    state = JSON.parse(text);
  } catch {
    state = emptyState();
  }
  if (!state || typeof state !== 'object') state = emptyState();
  if (!state.d || typeof state.d !== 'object') state.d = {};
  if (!state.meta || typeof state.meta !== 'object') state.meta = {};
  state.version = Number(state.version) || 0;
  return { state, etag: obj.etag, key };
}

export async function handleState(request, env, url, user) {
  const workspace = String(env.WORKSPACE_ID || 'default');
  const method = request.method;

  if (method === 'GET') {
    const { state, etag } = await readStateObject(env, workspace);
    return json({
      ok: true,
      workspace,
      version: state.version,
      at: state.at || 0,
      updatedBy: state.updatedBy || null,
      updatedAt: state.updatedAt || null,
      d: state.d,
      meta: state.meta,
      etag: etag || null,
    });
  }

  if (method === 'PUT') {
    const declared = Number(request.headers.get('Content-Length') || 0);
    if (declared > MAX_BODY_BYTES) return fail(413, 'This change set is too large to sync.');

    const body = await readJson(request);
    if (!body || typeof body !== 'object') return fail(400, 'Send a JSON object of changed containers.');
    const incoming = body.d && typeof body.d === 'object' ? body.d : null;
    if (!incoming) return fail(400, 'Nothing to save: expected { d: { container: "<json>" } }.');

    const keys = Object.keys(incoming);
    if (keys.length > MAX_KEYS) return fail(413, 'Too many containers in one save.');

    const baseVersion = body.baseVersion == null ? null : Number(body.baseVersion);
    const clientAt = Number(body.at) || Date.now();

    for (let attempt = 0; attempt < 10; attempt++) {
      const { state, etag, key } = await readStateObject(env, workspace);
      const stale = baseVersion != null && baseVersion !== state.version;

      let accepted = 0;
      for (const k of keys) {
        // who is signed in belongs to the browser session, never to the workspace
        if (k === 'AUTH') continue;
        const v = incoming[k];
        // null removes the container again (used by the smoke test's self-cleanup, and by
        // anything that has to drop a stale screen without inventing an empty value)
        if (v === null) {
          if (k in state.d) {
            delete state.d[k];
            delete state.meta[k];
            accepted++;
          }
          continue;
        }
        if (typeof v !== 'string') continue;
        if (v.length > MAX_BODY_BYTES) return fail(413, `Container ${k} is too large.`);
        state.d[k] = v;
        state.meta[k] = { at: clientAt, by: user.username };
        accepted++;
      }

      if (accepted === 0) {
        // nothing new (an empty push, or only the sign-in container) — no write needed
        return json({ ok: true, version: state.version, at: state.at, accepted: 0, stale, updatedBy: state.updatedBy });
      }

      state.version = state.version + 1;
      state.at = clientAt;
      state.updatedBy = user.username;
      state.updatedAt = new Date().toISOString();

      const next = JSON.stringify(state);
      const opts = {
        httpMetadata: { contentType: 'application/json; charset=utf-8', contentEncoding: 'gzip' },
        customMetadata: { version: String(state.version), updatedBy: user.username },
        ...(etag ? { onlyIf: { etagMatches: etag } } : {}),
      };
      const result = await env.STATE_BUCKET.put(key, await gzip(next), opts);
      if (result) {
        return json({
          ok: true,
          version: state.version,
          at: state.at,
          accepted,
          stale,
          updatedBy: state.updatedBy,
        });
      }
      // another writer landed first — read again and re-merge the same deltas
      await new Promise((resolve) => setTimeout(resolve, 15 + Math.random() * 45));
    }
    return fail(409, 'The workspace is being written by someone else right now. Retry in a moment.');
  }

  if (method === 'DELETE') {
    if (user.role !== 'admin') return fail(403, 'Only an administrator can reset the workspace.');
    await env.STATE_BUCKET.delete(stateKey(workspace));
    return json({ ok: true, version: 0, reset: true });
  }

  return fail(405, 'Method not allowed.');
}
