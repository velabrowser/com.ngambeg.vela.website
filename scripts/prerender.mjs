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
    "title": "Vela Browser - Privacy-first Android Browser",
    "description": "Vela Browser is a privacy-first Android browser with built-in uBlock Origin, encrypted DNS, an in-browser proxy, downloads, and consent-gated torrents."
  },
  {
    "path": "/p/privacy-policy",
    "title": "Privacy Policy - Vela Browser",
    "description": "How Vela Browser handles information. Browsing data stays on your device. No accounts, no advertising SDKs, and no third-party analytics."
  },
  {
    "path": "/p/terms-of-service",
    "title": "Terms of Service - Vela Browser",
    "description": "The terms that govern your use of Vela Browser, a privacy-first Android browser published by Ngambeg Cyber Media."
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
