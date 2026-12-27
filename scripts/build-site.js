'use strict';

const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');
const pages = [
  'index.html', 'robots.txt', 'sitemap.xml', 'site.webmanifest', 'ai.txt',
  'llms.txt', 'favicon.png', 'apple-touch-icon.png', 'site/hero.mp4', 'site/hero-mobile.mp4',
  'site/fonts/dmsans-OFL.txt', 'site/fonts/newsreader-OFL.txt',
];
const directories = [
  'es', 'pt', 'experiences', 'guides', 'partners', 'tailor-made', 'terms', 'privacy', 'cancellation',
  'thank-you', 'admin', 'test', 'site/images', 'site/fonts', 'template/css', 'template/js', 'web',
];
const publicAsset = /\.(?:html|css|js|webp|png|jpe?g|svg|ico|woff2)$/i;

function copy(relativePath) {
  const target = path.join(output, relativePath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(path.join(root, relativePath), target);
}

function copyDirectory(relativePath) {
  for (const entry of fs.readdirSync(path.join(root, relativePath), { withFileTypes: true })) {
    const child = path.join(relativePath, entry.name);
    if (entry.name.startsWith('.')) continue;
    if (entry.isDirectory()) copyDirectory(child);
    if (entry.isFile() && publicAsset.test(entry.name)) copy(child);
  }
}

fs.rmSync(output, { recursive: true, force: true });
for (const page of pages) copy(page);
for (const directory of directories) copyDirectory(directory);

// Keep the current static release until the authenticated catalogue is explicitly enabled.
if(require('../lib/bokun-catalogue').enabled()){
 for(const prefix of ['', 'pt/', 'es/']){
  fs.rmSync(path.join(output,prefix+'index.html'),{force:true});
  fs.rmSync(path.join(output,prefix+'experiences'),{recursive:true,force:true});
 }
 fs.rmSync(path.join(output,'sitemap.xml'),{force:true});
}
