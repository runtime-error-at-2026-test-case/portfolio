// Static QA checks for the built site (dist/). Zero dependencies.
// Usage: node scripts/check-site.mjs [--base=/Portfolio]
// Verifies: internal links/assets resolve, metadata, heading hierarchy,
// image alt text, safe external links, no stray "undefined"/empty hrefs.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import path from 'node:path';

const baseArg = process.argv.find((a) => a.startsWith('--base='));
const base = (baseArg ? baseArg.slice(7) : '/').replace(/\/+$/, '');
const dist = path.resolve('dist');
if (!existsSync(dist)) {
  console.error('dist/ not found. Run the build first.');
  process.exit(2);
}

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = path.join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const htmlFiles = walk(dist).filter((f) => f.endsWith('.html'));
const errors = [];
const warnings = [];
const err = (file, msg) => errors.push(`${path.relative(dist, file)}: ${msg}`);
const warn = (file, msg) => warnings.push(`${path.relative(dist, file)}: ${msg}`);

function resolveInternal(href, fromFile) {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean) return true; // pure fragment
  let rel;
  if (clean.startsWith('/')) {
    if (base && !clean.startsWith(base + '/') && clean !== base) return false;
    rel = clean.slice(base.length);
  } else {
    const fromRoute = '/' + path.relative(dist, path.dirname(fromFile)).replace(/\\/g, '/');
    rel = path.posix.normalize(path.posix.join(fromRoute, clean));
  }
  const target = path.join(dist, rel);
  if (existsSync(target) && statSync(target).isFile()) return true;
  if (existsSync(path.join(target, 'index.html'))) return true;
  return false;
}

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const is404 = file.endsWith('404.html');

  // Metadata
  if (!/<title>[^<]{3,}<\/title>/.test(html)) err(file, 'missing/empty <title>');
  if (!/<meta name="description" content="[^"]{10,}"/.test(html)) err(file, 'missing meta description');
  if (!/<html[^>]*\blang="/.test(html)) err(file, 'missing lang attribute');
  const noindex = /<meta name="robots" content="noindex"/.test(html);
  if (noindex && !is404) err(file, 'unexpected noindex on a public page');
  if (is404 && !noindex) err(file, '404 page should be noindex');
  if (!noindex && !/<link rel="canonical" href="https?:\/\//.test(html)) err(file, 'missing absolute canonical');
  if (noindex && /rel="canonical"/.test(html)) err(file, 'noindex page should not declare a canonical');

  // Headings: exactly one h1, no skipped levels
  const h1s = html.match(/<h1[\s>]/g) || [];
  if (h1s.length !== 1) err(file, `expected 1 <h1>, found ${h1s.length}`);
  const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  for (let i = 1; i < levels.length; i++) {
    if (levels[i] - levels[i - 1] > 1) warn(file, `heading level jumps h${levels[i - 1]} -> h${levels[i]}`);
  }

  // Images
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt=/.test(m[0])) err(file, `<img> without alt: ${m[0].slice(0, 80)}`);
  }

  // Links and assets
  for (const m of html.matchAll(/\s(href|src)="([^"]*)"/g)) {
    const [, attr, val] = m;
    if (val === '' && attr === 'href') { err(file, 'empty href'); continue; }
    if (/^(mailto:|tel:|data:|javascript:)/.test(val)) {
      if (val.startsWith('javascript:')) err(file, 'javascript: URL');
      if (val === 'mailto:') err(file, 'empty mailto');
      continue;
    }
    if (/^https?:\/\//.test(val)) continue;
    if (!resolveInternal(val, file)) err(file, `broken internal ${attr}: ${val}`);
  }
  for (const m of html.matchAll(/<a\b[^>]*href="https?:\/\/[^"]*"[^>]*>/g)) {
    if (/target="_blank"/.test(m[0]) && !/rel="[^"]*noopener|rel="[^"]*noreferrer/.test(m[0])) {
      err(file, `external target=_blank without rel: ${m[0].slice(0, 90)}`);
    }
  }
  if (/\bundefined\b|\[object Object\]|\bNaN\b/.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) {
    err(file, 'contains "undefined"/"[object Object]"/"NaN" in rendered output');
  }
}

// Sitemap + robots must exist and every sitemap URL must map to a built page.
const sitemapFile = path.join(dist, 'sitemap.xml');
if (!existsSync(sitemapFile)) {
  errors.push('sitemap.xml missing');
} else {
  const locs = [...readFileSync(sitemapFile, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  if (locs.length !== htmlFiles.length - 1) warnings.push(`sitemap has ${locs.length} URLs for ${htmlFiles.length - 1} indexable pages`);
  for (const p of locs) if (!resolveInternal(p, sitemapFile)) errors.push(`sitemap URL does not resolve: ${p}`);
}
if (!existsSync(path.join(dist, 'robots.txt'))) errors.push('robots.txt missing');
else if (!/Sitemap: https?:\/\//.test(readFileSync(path.join(dist, 'robots.txt'), 'utf8'))) errors.push('robots.txt lacks absolute Sitemap line');

console.log(`Checked ${htmlFiles.length} pages (base="${base || '/'}")`);
warnings.forEach((w) => console.log('  warn:', w));
if (errors.length) {
  console.error(`\n${errors.length} problem(s):`);
  errors.forEach((e) => console.error('  FAIL:', e));
  process.exit(1);
}
console.log('All static checks passed.');
