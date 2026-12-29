/**
 * Attachments in R2.
 *
 * The plugin kept uploaded photos / PDFs / video in the browser's IndexedDB
 * ("attachment bytes live in this browser's IndexedDB, not localStorage or WP").
 * On a shared workspace that means nobody else could open an attachment. Here the
 * bytes go to R2 and the app keeps a local copy as a cache, so previews stay
 * instant and a file uploaded by one user opens for everyone.
 *
 *     workspaces/<workspace>/files/<id>
 */

import { fail, json } from './util.js';

function fileKey(workspace, id) {
  return `workspaces/${workspace}/files/${id}`;
}

function validId(id) {
  return typeof id === 'string' && /^[A-Za-z0-9][A-Za-z0-9._-]{0,120}$/.test(id);
}

export async function handleFiles(request, env, url, user) {
  const workspace = String(env.WORKSPACE_ID || 'default');
  const id = decodeURIComponent(url.pathname.replace(/^\/api\/files\/?/, ''));
  if (!id) return fail(400, 'Missing attachment id.');
  if (!validId(id)) return fail(400, 'That attachment id is not valid.');

  const key = fileKey(workspace, id);

  if (request.method === 'PUT') {
    const type = request.headers.get('Content-Type') || 'application/octet-stream';
    if (!request.body) return fail(400, 'Empty upload.');
    const obj = await env.STATE_BUCKET.put(key, request.body, {
      httpMetadata: {
        contentType: type,
        contentDisposition: `inline; filename="${id}"`,
      },
      customMetadata: { uploadedBy: user.username, uploadedAt: new Date().toISOString() },
    });
    return json({ ok: true, id, size: obj.size, etag: obj.etag, type });
  }

  if (request.method === 'GET' || request.method === 'HEAD') {
    const range = request.headers.get('Range');
    const obj = await env.STATE_BUCKET.get(key, range ? { range: request.headers } : undefined);
    if (!obj) return fail(404, 'That attachment is not stored on the server.');

    const headers = new Headers();
    headers.set('Content-Type', obj.httpMetadata?.contentType || 'application/octet-stream');
    headers.set('ETag', obj.httpEtag);
    // ids are content-address-free but never rewritten → safe to cache hard
    headers.set('Cache-Control', 'private, max-age=31536000, immutable');
    headers.set('Accept-Ranges', 'bytes');
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('Content-Disposition', `inline; filename="${id}"`);

    if (obj.range && range) {
      const start = obj.range.offset || 0;
      const length = obj.range.length ?? Math.max(0, obj.size - start);
      headers.set('Content-Range', `bytes ${start}-${start + length - 1}/${obj.size}`);
      headers.set('Content-Length', String(length));
      return new Response(request.method === 'HEAD' ? null : obj.body, { status: 206, headers });
    }

    headers.set('Content-Length', String(obj.size));
    return new Response(request.method === 'HEAD' ? null : obj.body, { status: 200, headers });
  }

  if (request.method === 'DELETE') {
    await env.STATE_BUCKET.delete(key);
    return json({ ok: true, deleted: id });
  }

  return fail(405, 'Method not allowed.');
}

/** Manager endpoint used by the CLI: list what is in the bucket. */
export async function listFiles(env) {
  const workspace = String(env.WORKSPACE_ID || 'default');
  const out = [];
  let cursor;
  do {
    const page = await env.STATE_BUCKET.list({ prefix: `workspaces/${workspace}/files/`, cursor, limit: 500 });
    for (const o of page.objects || []) {
      out.push({ id: o.key.split('/').pop(), size: o.size, uploaded: o.uploaded, etag: o.etag });
    }
    cursor = page.truncated ? page.cursor : undefined;
  } while (cursor);
  return out;
}
