#!/usr/bin/env node
/**
 * Build the two zips this project ships with.
 *
 *   node tools/ship.mjs 51                → mcube-cmms-update-51.zip
 *   node tools/ship.mjs 51 --full         → both zips (adds mcube-cmms-full.zip)
 *   node tools/ship.mjs 51 --patch-rounds 50
 *                                         → a delivery that fixes the previous round's
 *                                           work rather than adding a new one
 *
 * One delivery, one number: every zip that goes out carries a round number of its own,
 * even when it only fixes what the round before it did — a rebuild never reuses the
 * name of a zip the reader may already have in Downloads.
 *
 * The update zip is an overlay, so it carries only what the site runs on:
 *
 *   · the deploy set below — the built bundle, the Worker sources, the build inputs
 *     it is worth keeping in step, the docs and the end-to-end test;
 *   · the patch files that are new to the reader — this round's (tools/patches/51*),
 *     plus any round named in --patch-rounds when this delivery did not add one.
 *
 * The patch files are the review trail for how app.js is cut from the WordPress
 * plugin — nothing at runtime reads them, and every earlier round's patches are
 * already in the reader's working tree. Shipping only this round's keeps the
 * overlay complete round by round (a repo that has applied the rounds in order can
 * still rebuild from the plugin) without re-sending 250 unchanged files every time.
 * The full zip carries all of them, so a lost or older tree can always be restored.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const round = (args.find((a) => /^\d+$/.test(a)) || '').padStart(2, '0');
const withFull = args.includes('--full');
const prIdx = args.indexOf('--patch-rounds');
const patchRounds = prIdx >= 0 && args[prIdx + 1]
  ? args[prIdx + 1].split(',').map((n) => n.trim().padStart(2, '0'))
  : [round];

if (!round || round === '00') {
  console.error('usage: node tools/ship.mjs NN [--full]');
  process.exit(1);
}

/* everything the overlay replaces — relative to the project root */
const DEPLOY = [
  'public/index.html',
  'public/assets/app.js',
  'public/assets/app.css',
  'public/assets/config.js',
  'public/assets/tpl-data.js',
  'public/assets/favicon.svg',
  'src/auth.js',
  'src/files.js',
  'src/index.js',
  'src/state.js',
  'src/util.js',
  'tools/build-app.mjs',
  'tools/check.mjs',
  'tools/standalone.css',
  'tools/shell.html',
  'tools/tpl-data.js',
  'tools/gen-tpl-data.py',
  'tools/seed.mjs',
  'tools/ship.mjs',
  'tests/e2e.py',
  'wrangler.jsonc',
  'package.json',
  'README.md',
  'DEPLOY.md',
  'DEPLOY-WINDOWS.md',
  'CLEAN-SHEET.md'
];

/* the patches that are new to the reader, added on top */
const patches = fs.readdirSync(path.join(root, 'tools/patches'))
  .filter((n) => patchRounds.some((r) => n.startsWith(r)))
  .sort()
  .map((n) => 'tools/patches/' + n);

const files = [...DEPLOY, ...patches];
const missing = files.filter((f) => !fs.existsSync(path.join(root, f)));
if (missing.length) {
  console.error('missing files:\n  ' + missing.join('\n  '));
  process.exit(1);
}

const zip = (out, list) => {
  const target = path.join(root, out);
  if (fs.existsSync(target)) fs.unlinkSync(target);
  execFileSync('zip', ['-q', target, '-@'], { cwd: root, input: list.join('\n') });
  const kb = (fs.statSync(target).size / 1024).toFixed(0);
  console.log(`  ${out}  ${list.length} files, ${kb} KB`);
};

console.log(`round ${round}`);
zip(`mcube-cmms-update-${round}.zip`, files);
if (patches.length) {
  console.log(`  (${patches.length} new patch file${patches.length > 1 ? 's' : ''}: ${patches.map((p) => p.split('/').pop()).join(', ')})`);
}

if (withFull) {
  const skip = ['node_modules', '.devdata', '.git', '.arena', 'dist', 'out', 'build'];
  const all = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
      const rel = dir ? dir + '/' + e.name : e.name;
      if (skip.includes(e.name)) continue;
      if (e.isDirectory()) walk(rel);
      else if (!/\.(zip|png)$/i.test(e.name)) all.push(rel);
    }
  };
  walk('');
  zip('mcube-cmms-full.zip', all);
}
