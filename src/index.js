/**
 * M-CUBE CMMS — Cloudflare Worker entry point.
 *
 * Serves the standalone app (Workers static assets) and the R2-backed API from
 * one origin, so there is no CORS and one deploy covers both:
 *
 *   /                     → public/index.html   (the SPA shell)
 *   /assets/*             → app JS + CSS
 *   /api/auth/*           → sign-in, sign-out, session, password, accounts
 *   /api/state            → GET/PUT/DELETE the shared workspace snapshot in R2
 *   /api/files/<id>       → GET/PUT/DELETE attachment bytes in R2
 *
 * Every /api route except the auth handshake requires a valid session cookie.
 */

import { handleAuth } from './auth.js';
import { handleFiles, listFiles } from './files.js';
import { handleState } from './state.js';
import { requireUser } from './auth.js';
import { fail, json } from './util.js';

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'same-origin',
  'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
};

const HTML_CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'", // the app renders style attributes from its templates
  "img-src 'self' data: blob:",
  "media-src 'self' blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

async function api(request, env, url) {
  const path = url.pathname;

  if (path === '/api/health') {
    const hasBucket = !!(env.STATE_BUCKET && typeof env.STATE_BUCKET.get === 'function');
    return json({ ok: true, service: 'mcube-cmms', build: 'assets-brackets-1', storage: hasBucket ? 'r2' : 'missing', time: new Date().toISOString() });
  }

  // the sign-in handshake is the only part of the API that runs unauthenticated
  const authResponse = await handleAuth(request, env, url);
  if (authResponse) return authResponse;

  // everything below needs a session
  const who = await requireUser(env, request);
  if (who.response) return who.response;

  if (path === '/api/state' || path.startsWith('/api/state/')) {
    return handleState(request, env, url, who.rec);
  }

  if (path.startsWith('/api/files')) {
    return handleFiles(request, env, url, who.rec);
  }

  if (path === '/api/admin/files' && request.method === 'GET') {
    if (who.rec.role !== 'admin') return fail(403, 'Administrator access is required.');
    return json({ ok: true, files: await listFiles(env) });
  }

  return fail(404, 'No such API route.');
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/api/')) {
      let response;
      try {
        response = await api(request, env, url);
      } catch (err) {
        console.error('API error', url.pathname, err && err.stack ? err.stack : err);
        response = fail(500, 'Something went wrong on the server. Please try again.');
      }
      const headers = new Headers(response.headers);
      Object.entries(SECURITY_HEADERS).forEach(([k, v]) => headers.set(k, v));
      headers.set('Cache-Control', headers.get('Cache-Control') || 'no-store');
      return new Response(response.body, { status: response.status, headers });
    }

    // static assets (Wrangler serves ./public through the ASSETS binding)
    const asset = await env.ASSETS.fetch(request);
    const headers = new Headers(asset.headers);
    const type = headers.get('Content-Type') || '';
    if (type.includes('text/html')) {
      headers.set('Content-Security-Policy', HTML_CSP);
      headers.set('Cache-Control', 'no-cache');
    } else if (url.pathname.startsWith('/assets/')) {
      // app.js / app.css are content-stable per deploy; bump ?v= when they change
      headers.set('Cache-Control', 'public, max-age=300');
    }
    Object.entries(SECURITY_HEADERS).forEach(([k, v]) => headers.set(k, v));
    return new Response(asset.body, { status: asset.status, headers });
  },
};
