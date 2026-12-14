// Checks the built site and the email templates for problems a reviewer could miss:
// missing files, images from other websites, embedded images and broken in-page links.
//
// Usage: npm run build && node scripts/check-build.mjs [build folder, default: dist]
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const dist = process.argv[2] ?? join(root, 'dist');
const EMAIL_ASSETS = 'https://raw.githubusercontent.com/simonmetcalfe/litg/main/assets/';
const problems = [];

const attrs = (html, tags, names) =>
  [...html.matchAll(new RegExp(`<(?:${tags})\\b[^>]*>`, 'gi'))].flatMap(([tag]) =>
    [...tag.matchAll(new RegExp(`\\s(${names})\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'gi'))].flatMap(m => {
      const value = m[2] ?? m[3];
      return m[1].toLowerCase() === 'srcset' ? value.split(/,\s+/).map(s => s.trim().split(/\s+/)[0]) : [value];
    }));

const cssUrls = text => [...text.matchAll(/url\(\s*["']?([^"')]+)/gi)].map(m => m[1]);
const isExternal = url => /^(https?:)?\/\//i.test(url);
const localPath = url => decodeURIComponent(url.split(/[?#]/)[0]);

function checkMedia(where, urls) {
  for (const url of urls) {
    if (/^data:image/i.test(url)) problems.push(`${where}: image embedded in the code`);
    else if (isExternal(url)) problems.push(`${where}: file loaded from another website: ${url}`);
    else if (url.startsWith('/') && !existsSync(join(dist, localPath(url)))) problems.push(`${where}: missing file: ${url}`);
  }
}

for (const page of ['index.html', '2026/index.html']) {
  const file = join(dist, page);
  if (!existsSync(file)) {
    problems.push(`${page}: page was not built`);
    continue;
  }
  const html = readFileSync(file, 'utf8');
  checkMedia(page, [...attrs(html, 'img|source|video|audio', 'src|srcset|poster'), ...attrs(html, 'link', 'href'), ...cssUrls(html)]);

  const ids = new Set(attrs(html, '[a-z][a-z0-9-]*', 'id'));
  for (const href of attrs(html, 'a', 'href')) {
    if (href.length > 1 && href.startsWith('#') && !ids.has(href.slice(1))) problems.push(`${page}: link to a section that doesn't exist: ${href}`);
  }
}

const cssDir = join(dist, '_astro');
for (const name of existsSync(cssDir) ? readdirSync(cssDir).filter(f => f.endsWith('.css')) : []) {
  checkMedia(`_astro/${name}`, cssUrls(readFileSync(join(cssDir, name), 'utf8')));
}

for (const name of readdirSync(join(root, 'emails')).filter(f => f.endsWith('.html'))) {
  const html = readFileSync(join(root, 'emails', name), 'utf8');
  for (const url of [...attrs(html, 'img', 'src|srcset'), ...attrs(html, '[a-z][a-z0-9-]*', 'background'), ...cssUrls(html)]) {
    if (!url.startsWith(EMAIL_ASSETS)) problems.push(`emails/${name}: image isn't from this repository: ${url.slice(0, 120)}`);
    else if (!existsSync(join(root, 'assets', localPath(url.slice(EMAIL_ASSETS.length))))) problems.push(`emails/${name}: missing image: ${url}`);
  }
}

if (problems.length) {
  console.error(`FAILED: ${problems.length} problem(s) found`);
  for (const p of [...new Set(problems)]) console.error(`  - ${p}`);
  process.exit(1);
}
console.log('Pages, images, in-page links and email images all check out.');
