import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_URL = 'https://vela.ngambeg.com';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = resolve(root, 'dist');
const templatePath = resolve(distDir, 'index.html');
const serverEntry = resolve(root, 'dist-server/entry-server.js');

// Skema URL bahasa: EN kanonis berprefix /en, ID berprefix /id.
// Path EN lama ('/', '/p/...') tidak di-prerender sebagai halaman, melainkan stub redirect di akhir file ini.
const routes = [
  {
    "path": "/en",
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
    "path": "/en/p/privacy-policy",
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
    "path": "/en/p/terms-of-service",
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

  // Path dasar tanpa prefix bahasa; canonical/hreflang dibangun dari base itu:
  // enUrl selalu /en + base dan idUrl selalu /id + base.
  const basePath =
    path === '/en' || path === '/id' ? '/' : path.startsWith('/en/') || path.startsWith('/id/') ? path.slice(3) : path
  const enUrl = `${SITE_URL}${basePath === '/' ? '/en' : `/en${basePath}`}`
  const idUrl = `${SITE_URL}${basePath === '/' ? '/id' : `/id${basePath}`}`
  html = html.replace(/(<link rel="canonical[^>]*>)/, `$1
    <link rel="alternate" hreflang="en" href="${enUrl}" />
    <link rel="alternate" hreflang="id" href="${idUrl}" />
    <link rel="alternate" hreflang="x-default" href="${enUrl}" />`)
  // Bahasa dokumen diambil dari prefix path (/en -> en, /id -> id).
  const lang = path === '/id' || path.startsWith('/id/') ? 'id' : 'en'
  html = html.replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
  return html;
}

for (const route of routes) {
  const appHtml = await render(route.path);
  let html = buildHtml(route);
  html = replaceTag(html, /<div id="app"><\/div>/, `<div id="app">${appHtml}</div>`);

  const outPath = resolve(distDir, route.path.replace(/^\//, ''), 'index.html');
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html, 'utf8');
  console.log(`prerender: wrote ${route.path}`);
}

// Stub redirect untuk path EN lama (termasuk '/'): path-path itu bukan halaman kanonis dan bukan rute SPA,
// jadi file dist-nya hanya pengalih client-side ke halaman berprefix bahasa yang setara.
// Canonical stub tetap absolut ke target /en agar crawler mengonsolidasikan sinyal ke URL kanonis,
// dengan noindex,follow supaya stub sendiri tidak terindeks. Pilihan bahasa: localStorage STORAGE_KEY
// situs ('id' -> /id setara, 'en' -> /en setara), lalu navigator.language ('id*' -> /id, selain itu /en).
// Meta refresh 0 adalah fallback tanpa JavaScript ke target /en.
// Title/description elemennya diturunkan dari target /en dengan penanda pindah agar tidak duplikat
// dengan halaman target (audit SEO menghitung title/description duplikat); og:title/og:description,
// h1, dan teks tautan tetap memakai title/description target persis. Stub juga membawa hreflang
// en/id/x-default dan tepat satu h1 agar lulus audit yang sama dengan halaman kanonis.
const STORAGE_KEY = 'vela-lang'; // harus sama dengan STORAGE_KEY di src/i18n.ts

function buildStubHtml({ title, description, enPath, idPath }) {
  const enUrl = `${SITE_URL}${enPath}`;
  const idUrl = `${SITE_URL}${idPath}`;
  const stubTitle = `${title} — Moved`;
  const stubDescription = `${description} This page has moved — read the canonical page at ${enUrl}.`;
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${stubTitle}</title>
    <meta name="description" content="${stubDescription}" />
    <meta name="robots" content="noindex,follow" />
    <link rel="canonical" href="${enUrl}" />
    <link rel="alternate" hreflang="en" href="${enUrl}" />
    <link rel="alternate" hreflang="id" href="${idUrl}" />
    <link rel="alternate" hreflang="x-default" href="${enUrl}" />
    <meta property="og:url" content="${enUrl}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta http-equiv="refresh" content="0; url=${enUrl}" />
  </head>
  <body>
    <h1>${title}</h1>
    <p><a href="${enPath}">${title}</a></p>
    <script>
      try {
        var stored = localStorage.getItem('${STORAGE_KEY}');
        var lang =
          stored === 'id' || stored === 'en'
            ? stored
            : navigator.language && navigator.language.toLowerCase().startsWith('id')
              ? 'id'
              : 'en';
        location.replace(lang === 'id' ? '${idPath}' : '${enPath}');
      } catch (e) {
        location.replace('${enPath}');
      }
    </script>
  </body>
</html>
`;
}

for (const route of routes.filter((r) => r.lang === 'en')) {
  // Target /en -> path lama: '/en' menjadi '/', '/en/p/...' menjadi '/p/...'.
  const basePath = route.path === '/en' ? '/' : route.path.slice('/en'.length);
  const enPath = route.path;
  const idPath = basePath === '/' ? '/id' : `/id${basePath}`;
  const html = buildStubHtml({ title: route.title, description: route.description, enPath, idPath });
  const outPath =
    basePath === '/'
      ? templatePath
      : resolve(distDir, basePath.replace(/^\//, ''), 'index.html');
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html, 'utf8');
  console.log(`prerender: wrote stub ${basePath} -> ${enPath} / ${idPath}`);
}

rmSync(resolve(root, 'dist-server'), { recursive: true, force: true });
