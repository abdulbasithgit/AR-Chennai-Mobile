// Builds the static site into dist/ for GitHub Pages:
//   1. client bundle (Vite)            -> dist/index.html + dist/static/*
//   2. server bundle (Vite SSR)        -> a temporary folder
//   3. prerender: the page's HTML is written into dist/index.html, so search
//      engines and visitors without JavaScript get the full content
//   4. 404.html, prerendered the same way (no JavaScript)
//   5. copy the files the site needs: robots.txt, CNAME, site/sitemap.xml, images, video
import {cp, mkdir, readFile, rm, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {build} from 'vite';

const root = join(import.meta.dirname, '..');
const dist = join(root, 'dist');
const ssrOut = join(root, 'node_modules/.cache/ar-ssr');

await build({configFile: join(root, 'vite.config.js'), logLevel: 'warn'});
await build({
  configFile: join(root, 'vite.config.js'),
  logLevel: 'warn',
  build: {ssr: join(root, 'src/entry-server.jsx'), outDir: ssrOut, emptyOutDir: true, copyPublicDir: false},
});

const {render, render404} = await import(pathToFileURL(join(ssrOut, 'entry-server.js')).href);

// 3. Home page
const template = await readFile(join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--app-html-->')) throw new Error('dist/index.html has no <!--app-html--> placeholder');
await writeFile(join(dist, 'index.html'), template.replace('<!--app-html-->', render()));

// 4. 404 page: the built stylesheet links, its own head, no scripts.
const cssLinks = [...template.matchAll(/<link rel="stylesheet"[^>]*href="\/static\/[^"]+\.css"[^>]*>/g)].map((m) => m[0]);
const notFound = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Page not found | AR Chennai Mobiles Karaikudi</title>
    <meta name="description" content="This page does not exist. Go to the AR Chennai Mobiles home page, Sekkalai Road, Karaikudi." />
    <!-- GitHub Pages serves this file with a 404 status for any missing URL.
         noindex keeps it out of search results. Paths are absolute (/...)
         because this page can be shown at any address. -->
    <meta name="robots" content="noindex" />
    <meta name="theme-color" content="#0a1628" />
    <link rel="icon" type="image/x-icon" href="/assets/images/AR-premium-favicon.ico" />
    ${cssLinks.join('\n    ')}
  </head>
  <body>
    ${render404()}
  </body>
</html>
`;
await writeFile(join(dist, '404.html'), notFound);

// 5. Static files (only what the page uses)
for (const f of ['robots.txt', 'CNAME']) await cp(join(root, f), join(dist, f));
// The new site's sitemap lives beside its page in site/: its image entries
// name the cropped showroom photos. The root sitemap.xml belongs to the live
// site and is left as it is.
await cp(join(root, 'site/sitemap.xml'), join(dist, 'sitemap.xml'));
await mkdir(join(dist, 'assets/images'), {recursive: true});
await mkdir(join(dist, 'assets/js'), {recursive: true});
const images = [
  'AR-premium-favicon.ico',
  'logo-ar-chennai-mobiles.png',
  'logo-ar-chennai-mobiles-crop.png',
  'og-share.jpg',
  'hero-video-poster.jpg',
  'Sample4.MP4',
  // Showroom photos, cropped above the camera's location stamp and saved
  // without metadata (the original store-slide-*.jpg files show coordinates).
  'showroom-smartphones.jpg',
  'showroom-smartphones-960.jpg',
  'showroom-feature-phones.jpg',
  'showroom-feature-phones-960.jpg',
  'showroom-awards.jpg',
  'showroom-awards-640.jpg',
];
for (const f of images) await cp(join(root, 'assets/images', f), join(dist, 'assets/images', f));
for (const f of ['config.js', 'analytics.js']) await cp(join(root, 'assets/js', f), join(dist, 'assets/js', f));

await rm(ssrOut, {recursive: true, force: true});
console.log('Built dist/ (prerendered index.html and 404.html)');
