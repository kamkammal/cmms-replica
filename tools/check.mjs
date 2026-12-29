#!/usr/bin/env node
/**
 * Syntax/lint gate for the built site.
 *
 * app.js is a classic script (sloppy mode), so it is compiled with `new Function`
 * rather than `node --check` — the bundle's own duplicate `refreshWo` declaration
 * is legal there and would fail module parsing. Everything else is ESM.
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

try {
  new Function(fs.readFileSync('public/assets/app.js', 'utf8'));
  console.log('  ok  public/assets/app.js parses as a classic script');
} catch (err) {
  console.error('  FAIL  public/assets/app.js:', err.message);
  process.exit(1);
}

for (const file of ['src/index.js', 'src/auth.js', 'src/state.js', 'src/files.js', 'src/util.js', 'dev/server.mjs', 'tools/build-app.mjs']) {
  try {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
    console.log(`  ok  ${file}`);
  } catch (err) {
    console.error(`  FAIL  ${file}:`, String(err.stderr || err.message).split('\n').slice(0, 3).join(' '));
    process.exit(1);
  }
}
console.log('all checks passed');
