# Vela Browser Website

Marketing site and legal pages for **Vela Browser** (`com.ngambeg.vela`), a
privacy-first Android browser. Built with Nuxt 4 + TypeScript + Tailwind CSS v4
and deployed as a **Cloudflare Worker** with server-side rendering (SSR) through
Nitro.

## Stack

- Nuxt 4 (Vue 3, Nitro SSR) + TypeScript
- Tailwind CSS v4 via `@tailwindcss/vite`
- `lucide-vue-next` icons
- Bilingual UI (English / Indonesian) with `@nuxtjs/i18n`, URL-prefixed
  (`/en/...`, `/id/...`)
- Cloudflare Workers (`wrangler`)

## Requirements

- [Bun](https://bun.sh) 1.4 or newer
- A Cloudflare account (only for deploying)

## Install

```sh
bun install
```

`postinstall` runs `nuxt prepare`, which generates the Nuxt types in `.nuxt/`.

## Run Locally

Start the dev server with hot reload:

```sh
bun run dev
```

Nuxt prints a local URL (default <http://localhost:3000>). Open it in a browser.

Every page exists in both languages, English under `/en` and Indonesian under
`/id`:

| Route | Page |
| --- | --- |
| `/en`, `/id` | Landing page |
| `/en/p/privacy-policy`, `/id/p/privacy-policy` | Privacy Policy |
| `/en/p/terms-of-service`, `/id/p/terms-of-service` | Terms of Service |

The `/p/...` paths match `LegalDocuments.kt` in the Android app, so links opened
from the app resolve correctly. Unprefixed paths redirect to the matching
language, detected from the `vela-lang` cookie, then the browser language, then
English.

## Build

```sh
bun run build
```

The SSR Worker and its static assets go to `.output/` (`.output/server` for the
Nitro server, `.output/public` for assets).

Preview the production build locally with the Workers runtime:

```sh
bun run preview
```

Type-check the Vue SFCs and app TypeScript (no emit):

```sh
bun run typecheck
```

## Deploy to Cloudflare Workers

The Worker config lives in `wrangler.jsonc`:

```jsonc
{
  "name": "vela-browser",
  "main": "./.output/server/index.mjs",
  "compatibility_date": "2026-09-13",
  "compatibility_flags": ["nodejs_compat"],
  "assets": {
    "directory": "./.output/public/",
    "binding": "ASSETS"
  }
}
```

The Worker runs the Nuxt SSR server and serves the built assets from the
`ASSETS` binding.

### Manual deploy

Authenticate once, then build and deploy:

```sh
bunx wrangler login
bun run deploy
```

`bun run deploy` runs `nuxt build` first, then `wrangler deploy`. To validate the
config without uploading:

```sh
bunx wrangler deploy --dry-run
```

### Automated deploy (GitHub Actions)

`.github/workflows/deploy-worker.yml` builds and deploys on every push to `main`
that touches the site, and can also be triggered manually from the Actions tab.

Add these repository secrets under `Settings > Secrets and variables > Actions`:

- `CLOUDFLARE_ACCOUNT_ID` - your Cloudflare account ID (32-character hex).
- `CLOUDFLARE_API_TOKEN` - an API token with the Worker permissions listed below.

#### Creating the API token

Create the token at <https://dash.cloudflare.com/profile/api-tokens> and grant
these permissions:

| Scope | Resource | Permission |
| --- | --- | --- |
| Account | Workers Scripts | Edit |
| Account | Account Settings | Read |
| User | User Details | Read |

`Workers Scripts > Edit` is the permission that actually uploads the Worker.
`Account Settings > Read` and `User Details > Read` let Wrangler validate the
token and resolve the account ID.

A token scoped only to **Cloudflare Pages** will not work - deploying a Worker
fails with `Authentication error [code: 10000]`.

Set the secrets from the CLI if you prefer:

```sh
gh secret set CLOUDFLARE_ACCOUNT_ID --repo velabrowser/com.ngambeg.vela.website
gh secret set CLOUDFLARE_API_TOKEN --repo velabrowser/com.ngambeg.vela.website
```

#### Troubleshooting

If the deploy step fails with:

```text
A request to the Cloudflare API (/accounts/.../workers/services/...) failed.
Please ensure it has the correct permissions for this operation.
Authentication error [code: 10000]
```

the API token is missing the `Account > Workers Scripts > Edit` permission (or it
expired). Create a new token with the permissions above, update the
`CLOUDFLARE_API_TOKEN` secret, and re-run the workflow.

### Custom domain

To serve the site at `vela.ngambeg.com`, add a route or custom domain to the
Worker in the Cloudflare dashboard (`Workers & Pages > vela-browser > Settings >
Domains & Routes`). No code change is required.

## Project Structure

```text
.
├─ nuxt.config.ts                  # Nuxt, i18n, Tailwind, Nitro (Cloudflare) config
├─ tsconfig.json                   # Extends the generated .nuxt/tsconfig.json
├─ wrangler.jsonc                  # Cloudflare Worker config
├─ i18n/
│  ├─ messages.ts                  # Bilingual message catalog (flat keys)
│  └─ i18n.config.ts               # vue-i18n config, expands the flat keys
├─ app/
│  ├─ app.vue                      # Shell: Navbar + NuxtPage + Footer, head/SEO
│  ├─ assets/css/main.css          # Theme tokens and utilities
│  ├─ components/
│  │  ├─ Navbar.vue
│  │  ├─ Footer.vue
│  │  ├─ GooglePlayButton.vue
│  │  ├─ BrowserWindowOrnament.vue
│  │  └─ CompassRingOrnament.vue
│  ├─ composables/
│  │  └─ usePageSeo.ts             # Per-page title/description/canonical/social tags
│  ├─ pages/
│  │  ├─ index.vue                 # Landing page
│  │  ├─ p/
│  │  │  ├─ privacy-policy.vue
│  │  │  └─ terms-of-service.vue
│  │  └─ [...slug].vue             # Unknown paths redirect to the locale home
│  └─ utils/
│     └─ site.ts                   # Site URL, app/package names, Play Store, support email
├─ scripts/
│  └─ generate-illustrations.mjs   # Regenerates the SVG illustrations in public/
├─ public/
│  ├─ vela_logo.png                # App logo (also favicon)
│  ├─ illustrations/               # Section illustrations
│  ├─ screenshots/                 # Phone and tablet screenshots
│  ├─ ads.txt, app-ads.txt          # AdMob publisher records
│  ├─ robots.txt                   # Crawler rules + sitemap reference
│  ├─ sitemap.xml                  # Route sitemap
│  ├─ llms.txt, pricing.md         # Machine-readable summaries
│  └─ _headers                     # Security and cache headers for static assets
└─ .github/workflows/deploy-worker.yml
```

## SEO

- **Server-side rendering** - every page is rendered by Nuxt on the Worker, so
  crawlers and social scrapers get the full body content, `<title>`,
  description, canonical, hreflang and Open Graph tags without running
  JavaScript.
- **Per-page metadata** - `usePageSeo()` sets the title, description, canonical,
  Open Graph and Twitter tags from `i18n/messages.ts` for the active page and
  language; `app.vue` adds `<html lang>`, the `en` / `id` / `x-default`
  hreflang alternates, and the `Organization` + `WebSite` + `SoftwareApplication`
  JSON-LD.
- **Language URLs** - `@nuxtjs/i18n` serves every page at `/en/...` and
  `/id/...` and redirects unprefixed paths using the `vela-lang` cookie or the
  browser language.
- **`robots.txt` + `sitemap.xml`** - served from `public/`.
- **Canonical host** - all absolute URLs use `https://vela.ngambeg.com`. Update
  `SITE_URL` in `app/utils/site.ts` (and the URLs in `robots.txt` and
  `sitemap.xml`) if the domain changes.

## Updating Content

- **Play Store link** - defined as `PLAY_STORE_URL` in `app/utils/site.ts`; the
  components import it from there.
- **Copy / translations** - edit the `en` and `id` objects in `i18n/messages.ts`.
- **Language** - the EN/ID toggle is in the Navbar. The choice is stored in the
  `vela-lang` cookie, and English is the default.
- **Brand colors** - the palette is defined in the `@theme` block in
  `app/assets/css/main.css` (`--color-vela-blue`, `--color-vela-cyan`,
  `--color-vela-navy`, plus the slate scale).
- **Logo** - replace `public/vela_logo.png`. The source file is
  `assets/branding/vela_logo.png` in the `vela-browser` Android repository.
- **Legal text** - the sections live in `i18n/messages.ts` (`privacy.*` and
  `terms.*`) and render in `app/pages/p/privacy-policy.vue` /
  `app/pages/p/terms-of-service.vue`. Bump `LAST_UPDATED` in
  `app/utils/site.ts` when the text changes.
- **Illustrations** - regenerate the SVGs in `public/illustrations/` with
  `bun scripts/generate-illustrations.mjs`.

## Notes

- `.output/`, `.nuxt/` and `node_modules/` are gitignored.
- `public/_headers` covers static assets only; HTML security headers come from
  the `routeRules` block in `nuxt.config.ts`.
