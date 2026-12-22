// Makes a page for every address on the site, so links like adityakaushik.xyz/work/sp3nd
// work when opened directly, reloaded or shared.
//
// GitHub Pages can only send files that exist, so each address gets a copy of index.html:
//   brand.html            -> /brand
//   visuals.html          -> /visuals
//   work/<slug>.html      -> /work/<slug>   (one per project in js/data.js)
//   404.html              -> any other address (the site then shows the homepage)
//
// Run it after adding, removing or renaming a project, or after changing index.html:
//   node tools/make-pages.js
// Never edit the copies themselves: they are replaced every time this runs.

const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const write = (f, text) => {
  fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true });
  fs.writeFileSync(path.join(root, f), text);
};

global.window = {};
new Function('window', read('js/data.js'))(window);
const slugs = window.PROJECTS.map((p) => p.slug);

const index = read('index.html');
const DOMAIN = 'https://adityakaushik.xyz/';
const NOTE = '<!-- Made by tools/make-pages.js from index.html. Edit index.html instead, then run: node tools/make-pages.js -->\n';
if (!index.includes(`<link rel="canonical" href="${DOMAIN}">`)) throw new Error('index.html: canonical link not found');

// the copy for one address: same page, with its own address in the canonical and og:url tags
const pageFor = (address) => index
  .replace('<!DOCTYPE html>\n', '<!DOCTYPE html>\n' + NOTE)
  .replace(`<link rel="canonical" href="${DOMAIN}">`, `<link rel="canonical" href="${DOMAIN}${address}">`)
  .replace(`<meta property="og:url" content="${DOMAIN}">`, `<meta property="og:url" content="${DOMAIN}${address}">`);

// remove pages for projects that no longer exist
const workDir = path.join(root, 'work');
if (fs.existsSync(workDir)) {
  for (const f of fs.readdirSync(workDir)) {
    if (f.endsWith('.html') && !slugs.includes(f.slice(0, -5))) fs.unlinkSync(path.join(workDir, f));
  }
}

write('404.html', pageFor(''));
write('brand.html', pageFor('brand'));
write('visuals.html', pageFor('visuals'));
slugs.forEach((s) => write(`work/${s}.html`, pageFor(`work/${s}`)));
console.log(`Made 404.html, brand.html, visuals.html and ${slugs.length} project pages: ${slugs.map((s) => `work/${s}.html`).join(', ')}`);
