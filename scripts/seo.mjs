import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_URL = 'https://vela.ngambeg.com';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = resolve(root, 'dist');
const templatePath = resolve(distDir, 'index.html');

const routes = [
  {
    path: '/p/privacy-policy',
    title: 'Privacy Policy - Vela Browser',
    description:
      'How Vela Browser handles information. Browsing data stays on your device. No accounts, no advertising SDKs, and no third-party analytics.',
  },
  {
    path: '/p/terms-of-service',
    title: 'Terms of Service - Vela Browser',
    description:
      'The terms that govern your use of Vela Browser, a privacy-first Android browser published by Ngambeg Cyber Media.',
  },
];

const template = readFileSync(templatePath, 'utf8');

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
  const outDir = resolve(distDir, route.path.replace(/^\//, ''));
  mkdirSync(outDir, { recursive: true });
  writeFileSync(resolve(outDir, 'index.html'), buildHtml(route), 'utf8');
  console.log(`seo: wrote ${route.path}/index.html`);
}
