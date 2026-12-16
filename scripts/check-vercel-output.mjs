import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const output = process.argv[2] || 'dist';
const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
assert.equal(config.framework, 'vite');
assert.equal(config.outputDirectory, 'dist');
const fallback = config.rewrites.find(rule => rule.destination === '/index.html');
assert.ok(fallback, 'Vercel requires a SPA fallback');
const match = new RegExp(`^${fallback.source}$`);
for (const path of ['/', '/assistant', '/admin', '/community', '/portfolio', '/auth', '/profile', '/contact', '/blog', '/services', '/about']) {
  assert.ok(match.test(path), `Missing deep-link fallback for ${path}`);
}
assert.ok(!match.test('/api/assistant'), 'Fallback must not swallow the compatibility function');
const html = readFileSync(`${output}/index.html`, 'utf8');
assert.ok(!html.includes('/src/main.tsx'), 'Output must reference compiled scripts');
const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)];
assert.ok(scripts.length, 'No compiled application entry');
for (const [, path] of scripts) assert.ok(existsSync(`${output}${path}`), `Missing bundle ${path}`);
for (const name of ['yemelink', 'skillgap', 'stephane', 'livora', 'arkigai', 'youtube']) {
  assert.ok(existsSync(`${output}/projects/${name}.jpg`), `Missing project thumbnail: ${name}`);
}
assert.ok(existsSync(`${output}/favicon.png`), 'Missing brand favicon');
for (const name of ['earth-blue-marble.jpg', 'earth-topology.png']) assert.ok(existsSync(`${output}/textures/${name}`), `Missing globe texture: ${name}`);
console.log('Vercel output checks passed: deep links, compiled entry, six thumbnails, globe textures, and favicon.');
