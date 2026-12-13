// Checks the built site. `node scripts/check-site.mjs [dist] [base-dist]`
// With base-dist (Dependabot PRs): the same content built with the old
// dependencies must show the same text, links and images.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';

const [dist = 'dist', base] = process.argv.slice(2);
const SITE = 'https://karellostudio.com';
const errors = [];
const fail = (m) => errors.push(m);

// Every published page. New pages are fine; a missing one fails. Remove a line
// only when the page is removed on purpose.
const PUBLIC = [
  '/', '/press/', '/projects/', '/timeline/', '/journal/',
  '/journal/categrove-mixed-radio-party-rooms/', '/journal/pen-paper-and-categrove/',
  '/journal/separating-the-offline-word-engine/', '/journal/starting-offline-and-three-pebbles/',
  '/journal/three-pebbles-ai-engine/', '/journal/three-pebbles-browser-wasm-demo/',
  '/journal/three-pebbles-nearby-multiplayer/', '/journal/three-pebbles-themes-and-first-ui/',
  '/journal/zero-trust-signed-offline-pack-updates/',
  '/three-pebbles/', '/categrove/', '/word-tray/', '/couch-spy/',
  '/three-pebbles/privacy/', '/three-pebbles/terms/',
];
// Built, but kept out of the sitemap (astro.config.mjs).
const UNLISTED = [
  '/categrove/privacy/', '/categrove/terms/', '/word-tray/privacy/', '/word-tray/terms/',
  '/couch-spy/privacy/', '/couch-spy/terms/', '/sumicross/privacy/', '/sumicross/terms/',
  '/browcard/privacy/', '/browcard/terms/',
];
// Not announced yet: legal pages only.
const HIDDEN = ['sumicross', 'browcard', 'sekry'];
const FILES = [
  '404.html', 'rss.xml', 'sitemap-index.xml', 'sitemap-0.xml', 'CNAME', 'robots.txt', 'app-ads.txt',
  'assets/press/three-pebbles-press-kit.zip', 'assets/press/categrove-press-kit.zip',
  ...['index.html', 'flutter.js', 'flutter_bootstrap.js', 'main.dart.mjs', 'main.dart.wasm', 'engine_worker.js']
    .map((f) => `three-pebbles/play/${f}`),
];
const MIN_TEXT = 150; // characters; the 404 page, the smallest, has 190

const walk = (d) => readdirSync(d, { withFileTypes: true })
  .flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const files = (d) => walk(d).map((f) => relative(d, f));
const read = (d, f) => readFileSync(join(d, f), 'utf8');
const pageFile = (p) => `${p.slice(1)}index.html`;
const text = (html) => html.replace(/<(script|style)\b.*?<\/\1>/gs, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const refs = (s) => [
  ...[...s.matchAll(/\s(?:src|href|poster)="([^"]*)"/g)].map((m) => m[1]),
  ...[...s.matchAll(/\ssrcset="([^"]*)"/g)].flatMap((m) => m[1].split(',').map((x) => x.trim().split(/\s+/)[0])),
  ...[...s.matchAll(/url\(\s*["']?([^)"']+)/g)].map((m) => m[1]),
  ...[...s.matchAll(/property="og:image" content="([^"]*)"/g)].map((m) => m[1]),
];

for (const f of [...FILES, ...[...PUBLIC, ...UNLISTED].map(pageFile)]) {
  if (!existsSync(join(dist, f)) || statSync(join(dist, f)).size === 0) fail(`missing or empty: ${f}`);
}
for (const d of ['three-pebbles/play/canvaskit', 'three-pebbles/play/pkg', 'three-pebbles/play/assets']) {
  if (!existsSync(join(dist, d)) || !walk(join(dist, d)).length) fail(`web demo folder empty: ${d}`);
}

const all = files(dist);
for (const f of all.filter((f) => /\.(html|css)$/.test(f))) {
  const s = read(dist, f);
  if (f.endsWith('.html') && !f.startsWith('three-pebbles/play/') && text(s).length < MIN_TEXT) fail(`almost empty page: ${f}`);
  const root = s.match(/<base href="([^"]*)"/)?.[1];
  for (let r of refs(s)) {
    if (r.startsWith(SITE)) r = r.slice(SITE.length) || '/';
    if (/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(r)) continue;
    r = decodeURI(r.split('#')[0].split('?')[0]);
    if (!r || (f === '404.html' && r === '/404/')) continue;
    let q = r.startsWith('/') ? join(dist, r) : resolve(root ? join(dist, root) : join(dist, dirname(f)), r);
    if (existsSync(q) && statSync(q).isDirectory()) q = join(q, 'index.html');
    if (!existsSync(q)) fail(`dead link in ${f}: ${r}`);
  }
}

if (existsSync(join(dist, 'sitemap-0.xml'))) {
  const listed = new Set([...read(dist, 'sitemap-0.xml').matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1].replace(SITE, '')));
  for (const p of PUBLIC) if (!listed.has(p)) fail(`sitemap lacks ${p}`);
  for (const p of listed) {
    if (UNLISTED.includes(p) || HIDDEN.some((g) => p.startsWith(`/${g}/`))) fail(`sitemap must not list ${p}`);
  }
}
for (const p of UNLISTED.filter((p) => p.startsWith('/categrove/'))) {
  if (existsSync(join(dist, pageFile(p))) && !/name="robots" content="noindex/.test(read(dist, pageFile(p)))) fail(`${p} lost its noindex`);
}
for (const g of HIDDEN) {
  if (existsSync(join(dist, g, 'index.html'))) fail(`hidden game has a page: /${g}/`);
  for (const f of all) if (f.startsWith('assets/') && f.includes(g)) fail(`hidden game asset published: ${f}`);
  if (existsSync(join(dist, 'index.html')) && read(dist, 'index.html').includes(`href="/${g}/`)) fail(`home links to hidden game ${g}`);
}

if (base) {
  const unhash = (s) => s.replace(/(_astro\/[^."')\s]+)\.[\w-]{8}\./g, '$1.');
  const view = (d, f) => {
    const s = read(d, f);
    if (!f.endsWith('.html')) return unhash(s);
    const meta = [...s.matchAll(/<meta [^>]*content="([^"]*)"/g)].map((m) => m[1]);
    return unhash([text(s), ...meta, ...refs(s)].join('\n'));
  };
  const after = new Set(all.map(unhash));
  for (const f of files(base)) {
    if (!after.has(unhash(f))) fail(`gone since base: ${f}`);
    else if (/\.(html|xml)$/.test(f) && !f.startsWith('three-pebbles/play/') && view(base, f) !== view(dist, f)) fail(`output differs from base: ${f}`);
  }
  const css = (d) => files(d).filter((f) => f.endsWith('.css')).reduce((n, f) => n + statSync(join(d, f)).size, 0);
  const [a, b] = [css(base), css(dist)];
  if (Math.abs(b - a) > a * 0.2) fail(`CSS size changed: ${a} -> ${b} bytes`);
}

if (errors.length) {
  console.error(`${errors.length} problem(s):\n${errors.slice(0, 40).join('\n')}`);
  process.exit(1);
}
console.log(`site ok: ${all.length} files${base ? ', same output as base' : ''}`);
