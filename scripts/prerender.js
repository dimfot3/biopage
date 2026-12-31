// Runs after `vite build`. Writes the main page's HTML and the description and
// link-preview tags into dist/index.html, so they are there without JavaScript.
import { readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const SITE = 'https://dimfot3.github.io';
const FILE = 'dist/index.html';

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Replaces text that must be there exactly once, so a changed template fails the build.
const replaceOnce = (html, from, to) => {
  if (html.split(from).length !== 2) throw new Error(`Expected exactly one "${from}" in ${FILE}`);
  return html.replace(from, () => to);
};

const vite = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
  const { profile } = await vite.ssrLoadModule('/src/data/profile.js');

  const url = SITE + vite.config.base;
  const title = escape(`${profile.name} | ${profile.title}`);
  const description = escape(profile.about[0]);
  const image = url + profile.avatar;

  const tags = `
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:alt" content="${escape(profile.name)}" />
    <meta name="twitter:card" content="summary_large_image" />
  </head>`;

  // #running shows the other page, so clear the main page before it is painted.
  const body = `<div id="root">${renderToString(createElement(App))}</div>
    <script>if (location.hash === '#running') document.getElementById('root').textContent = '';</script>`;

  let html = await readFile(FILE, 'utf8');
  html = replaceOnce(html, '</head>', tags.trimStart());
  html = replaceOnce(html, '<div id="root"></div>', body);
  await writeFile(FILE, html);
  console.log(`Prerendered ${FILE}`);
} finally {
  await vite.close();
}
