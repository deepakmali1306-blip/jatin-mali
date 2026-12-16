/**
 * Copies the built site (dist/) to artifact/ with relative asset paths,
 * so it can be shared as a Claude artifact link.
 * Run with:  npm run build:artifact
 */
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const out = 'artifact';
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
// Artifacts reserve names starting with "_", so assets go in assets/.
cpSync('dist/_astro', `${out}/assets`, { recursive: true });
cpSync('dist/favicon.svg', `${out}/favicon.svg`);

const search =
  'A single-page portfolio website for a freelance video editor. Visitors scroll through a hero, about, skills, work, process and contact sections set in a deep blue night palette with smooth motion. Similar to a personal site or creative résumé for reels and promo video editing.';

let html = readFileSync('dist/index.html', 'utf8')
  .replaceAll('"/_astro/', '"./assets/')
  .replace('href="/favicon.svg"', 'href="./favicon.svg"')
  .replace(/<link rel="sitemap"[^>]*>/, '')
  .replace('</title>', `</title><meta name="claude:search" content="${search}">`);

writeFileSync(`${out}/index.html`, html);
console.log(`artifact/ ready (${(html.length / 1024).toFixed(1)} KB index.html)`);
