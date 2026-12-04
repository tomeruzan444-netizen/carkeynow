// sitemap-lastmod.mjs: real lastmod dates in out/sitemap.xml
//
// Runs after `next build`, in CI before the deploy. app/sitemap.ts writes the
// build time as lastmod for every URL, which tells Google that all 164 pages
// change on every deploy. This script replaces it with the date the page's
// content last changed:
//
//   1. For every URL in out/sitemap.xml, find its built HTML through the
//      canonical tag and hash the page body (<main>, without the sidebar,
//      navigation, scripts and build hashes).
//   2. Compare with the same page in the previous deploy (the `deploy`
//      branch, which holds the previous out/ directory).
//   3. Same body: keep the previous lastmod. Different or new page: now.
//
// The first deploy with this script has no trusted previous dates (the old
// sitemap marked every page with the build time), so it takes them from
// lib/lastmod-seed.json, computed once from the git history of
// manual-pages.ts and wp-pages.ts. A marker comment in the sitemap tells the
// next run that its dates can be trusted.
//
// Usage: node scripts/sitemap-lastmod.mjs [previous-ref]   (default origin/deploy)
// Env:   LASTMOD_NOW to fix "now" (tests).

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const OUT = 'out';
const SITEMAP = path.join(OUT, 'sitemap.xml');
const SEED = 'lib/lastmod-seed.json';
const MARKER = '<!-- lastmod: content-based, scripts/sitemap-lastmod.mjs -->';
const PREV = process.argv[2] || 'origin/deploy';
const NOW = process.env.LASTMOD_NOW || new Date().toISOString().replace(/\.\d+Z$/, 'Z');

function body(html) {
  const a = html.indexOf('<main');
  const b = html.indexOf('</main>', a);
  if (a < 0 || b < 0) return null;
  return html
    .slice(a, b)
    .replace(/<(aside|nav|script|style|noscript|template)\b[\s\S]*?<\/\1>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\/_next\/[^"'\s)]+/g, '/_next/')
    .replace(/\s+/g, ' ')
    .trim();
}
const hash = (s) => crypto.createHash('sha1').update(s).digest('hex');

function prevFile(rel) {
  try {
    return execFileSync('git', ['show', `${PREV}:${rel}`], { maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'ignore'] }).toString('utf8');
  } catch {
    return null;
  }
}

// canonical URL (decoded) -> path of the built file, relative to out/
const byUrl = new Map();
const candidates = ['index.html'];
for (const d of fs.readdirSync(OUT, { withFileTypes: true })) {
  if (d.isDirectory() && fs.existsSync(path.join(OUT, d.name, 'index.html'))) candidates.push(`${d.name}/index.html`);
}
for (const rel of candidates) {
  const m = fs.readFileSync(path.join(OUT, rel), 'utf8').match(/<link rel="canonical" href="([^"]+)"/);
  if (m) byUrl.set(decodeURI(m[1]), rel);
}

const prevSitemap = prevFile('sitemap.xml') || '';
const trusted = prevSitemap.includes(MARKER);
const prevDates = new Map();
for (const m of prevSitemap.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) prevDates.set(m[1], m[2]);
const seed = fs.existsSync(SEED) ? JSON.parse(fs.readFileSync(SEED, 'utf8')) : {};

let xml = fs.readFileSync(SITEMAP, 'utf8');
const stats = { kept: 0, changed: [], seeded: 0, unmatched: [] };
xml = xml.replace(/<loc>([^<]+)<\/loc>(\s*)<lastmod>[^<]*<\/lastmod>/g, (all, loc, ws) => {
  const rel = byUrl.get(loc);
  if (!rel) {
    stats.unmatched.push(loc);
    return `<loc>${loc}</loc>${ws}<lastmod>${NOW}</lastmod>`;
  }
  const slug = rel === 'index.html' ? '' : decodeURI(new URL(loc).pathname).replace(/^\/|\/$/g, '');
  let date;
  if (!trusted) {
    date = seed[slug] || NOW;
    stats.seeded++;
  } else {
    const cur = body(fs.readFileSync(path.join(OUT, rel), 'utf8'));
    const old = prevFile(rel); // the deploy branch root is the old out/
    const same = cur && old && body(old) !== null && hash(body(old)) === hash(cur);
    if (same && prevDates.get(loc)) {
      date = prevDates.get(loc);
      stats.kept++;
    } else {
      date = NOW;
      stats.changed.push(slug || '/');
    }
  }
  return `<loc>${loc}</loc>${ws}<lastmod>${date}</lastmod>`;
});
xml = xml.replace(/^(<\?xml[^>]*\?>)\s*/, `$1\n${MARKER}\n`);
fs.writeFileSync(SITEMAP, xml);

console.log(`sitemap-lastmod: previous=${PREV} ${prevSitemap ? (trusted ? 'trusted' : 'untrusted, using seed') : 'not found, using seed'}`);
console.log(`  kept ${stats.kept}, changed ${stats.changed.length}, seeded ${stats.seeded}, unmatched ${stats.unmatched.length}`);
if (stats.changed.length) console.log('  changed: ' + stats.changed.join(', '));
if (stats.unmatched.length) {
  console.error('  no built page for: ' + stats.unmatched.join(', '));
  process.exit(1);
}
