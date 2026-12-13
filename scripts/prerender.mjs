import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_URL = 'https://vela.ngambeg.com';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = resolve(root, 'dist');
const templatePath = resolve(distDir, 'index.html');
const serverEntry = resolve(root, 'dist-server/entry-server.js');

const routes = [
  {
    "path": "/",
    "lang": "en",
    "title": "Vela Uncensored Web Browser - Privacy-first Android Browser",
    "description": "Vela Browser is a privacy-first Android browser with built-in uBlock Origin, encrypted DNS, an in-browser proxy, downloads, and consent-gated torrents."
  },
  {
    "path": "/id",
    "lang": "id",
    "title": "Vela Uncensored Web Browser - Browser Android yang Mengutamakan Privasi",
    "description": "Vela Browser adalah browser Android yang mengutamakan privasi dengan uBlock Origin bawaan, DNS terenkripsi, proxy dalam browser, unduhan, dan torrent dengan persetujuan."
  },
  {
    "path": "/p/privacy-policy",
    "lang": "en",
    "title": "Privacy Policy - Vela Browser",
    "description": "How Vela Browser handles information. Browsing data stays on your device. No accounts, no advertising SDKs, and no third-party analytics."
  },
  {
    "path": "/id/p/privacy-policy",
    "lang": "id",
    "title": "Kebijakan Privasi - Vela Browser",
    "description": "Bagaimana Vela Browser menangani informasi. Data penjelajahan tetap di perangkatmu. Tanpa akun, tanpa SDK iklan, dan tanpa analitik pihak ketiga."
  },
  {
    "path": "/p/terms-of-service",
    "lang": "en",
    "title": "Terms of Service - Vela Browser",
    "description": "The terms that govern your use of Vela Browser, a privacy-first Android browser published by Ngambeg Cyber Media."
  },
  {
    "path": "/id/p/terms-of-service",
    "lang": "id",
    "title": "Syarat & Ketentuan - Vela Browser",
    "description": "Syarat yang mengatur penggunaan Vela Browser, browser Android yang mengutamakan privasi dari Ngambeg Cyber Media."
  }
];

const template = readFileSync(templatePath, 'utf8');
const { render } = await import(serverEntry);

function replaceTag(html, pattern, replacement) {
  if (!pattern.test(html)) {
    throw new Error(`SEO template tag not found: ${pattern}`);
  }
  return html.replace(pattern, replacement);
}

function buildHtml({ title, description, path }) {
  const url = `${SITE_URL}${path}`;

  let html = template;

  html = replaceTag(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  html = replaceTag(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${description}" />`,
  );
  html = replaceTag(
    html,
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${url}" />`,
  );
  html = replaceTag(
    html,
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${url}" />`,
  );
  html = replaceTag(
    html,
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${title}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${description}" />`,
  );
  html = replaceTag(
    html,
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${title}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${description}" />`,
  );

  const basePath = path === '/id' ? '/' : path.startsWith('/id/') ? path.slice(3) : path
  const enUrl = `${SITE_URL}${basePath}`
  const idUrl = `${SITE_URL}${basePath === '/' ? '/id' : `/id${basePath}`}`
  html = html.replace(/(<link rel="canonical[^>]*>)/, `$1
    <link rel="alternate" hreflang="en" href="${enUrl}" />
    <link rel="alternate" hreflang="id" href="${idUrl}" />
    <link rel="alternate" hreflang="x-default" href="${enUrl}" />`)
  if (path === '/id' || path.startsWith('/id/')) {
    html = html.replace(/<html lang="[^"]*"/, '<html lang="id"')
  }
  return html;
}

for (const route of routes) {
  const appHtml = await render(route.path);
  let html = buildHtml(route);
  html = replaceTag(html, /<div id="app"><\/div>/, `<div id="app">${appHtml}</div>`);

  const outPath =
    route.path === '/'
      ? templatePath
      : resolve(distDir, route.path.replace(/^\//, ''), 'index.html');
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html, 'utf8');
  console.log(`prerender: wrote ${route.path}`);
}

rmSync(resolve(root, 'dist-server'), { recursive: true, force: true });
