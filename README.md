# Vela Browser Website

Marketing site and legal pages for **Vela Browser** (`com.ngambeg.vela`), a
privacy-first Android browser. Built with Vue 3 + TypeScript + Vite + Tailwind CSS
v4 and deployed as a **Cloudflare Worker** with static assets.

## Stack

- Vue 3 + TypeScript + Vite 6
- Tailwind CSS v4 via `@tailwindcss/vite`
- `lucide-vue-next` icons
- Client-side routing with `vue-router`
- Cloudflare Workers Static Assets (`wrangler`)

## Requirements

- Node.js 22 or newer
- npm 10 or newer
- A Cloudflare account (only for deploying)

## Install

```powershell
npm install
```

## Run Locally

Start the dev server with hot reload:

```powershell
npm run dev
```

Vite prints a local URL (default <http://localhost:5173>). Open it in a browser.

Available routes:

| Route | Page |
| --- | --- |
| `/en` | Landing page (canonical EN; `/id` for Indonesian) |
| `/en/p/privacy-policy` | Privacy Policy |
| `/en/p/terms-of-service` | Terms of Service |

The `/p/...` paths match `LegalDocuments.kt` in the Android app, so links opened
from the app resolve correctly.

## Build

```powershell
npm run build
```

Output goes to `dist/` (`index.html`, hashed assets under `assets/`,
`vela_logo.png`, and `_headers`).

Preview the production build locally:

```powershell
npm run preview
```

## Deploy to Cloudflare Workers

The Worker config lives in `wrangler.jsonc`:

```jsonc
{
  "name": "vela-browser",
  "compatibility_date": "2026-09-13",
  "assets": {
    "directory": "./dist",
    "not_found_handling": "single-page-application"
  }
}
```

`not_found_handling: single-page-application` makes unknown paths fall back to
`index.html`, so client-side routes work on refresh.

### Manual deploy

Authenticate once, then build and deploy:

```powershell
npx wrangler login
npm run deploy
```

`npm run deploy` runs `vue-tsc --noEmit && vite build` first, then `wrangler deploy`. To validate the
config without uploading:

```powershell
npx wrangler deploy --dry-run
```

### Automated deploy (GitHub Actions)

`.github/workflows/deploy-worker.yml` builds and deploys on every push to `main`
that touches the site, and can also be triggered manually from the Actions tab.

Add these repository secrets under `Settings > Secrets and variables > Actions`:

- `CLOUDFLARE_ACCOUNT_ID` — your Cloudflare account ID (32-character hex).
- `CLOUDFLARE_API_TOKEN` — an API token with the Worker permissions listed below.
- `CLOUDFLARE_PROJECT_NAME` — *(optional)* Worker name to deploy to. Defaults to
  `vela-browser` when the secret is not set.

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

A token scoped only to **Cloudflare Pages** will not work — deploying a Worker
fails with `Authentication error [code: 10000]`.

Set the secrets from the CLI if you prefer:

```powershell
gh secret set CLOUDFLARE_ACCOUNT_ID --repo velabrowser/com.ngambeg.vela.website
gh secret set CLOUDFLARE_API_TOKEN --repo velabrowser/com.ngambeg.vela.website
gh secret set CLOUDFLARE_PROJECT_NAME --repo velabrowser/com.ngambeg.vela.website --body "vela-browser"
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
├─ index.html                      # HTML entry, meta tags, fonts
├─ vite.config.ts                  # Vue + Tailwind plugins
├─ tsconfig.json                   # TypeScript config
├─ wrangler.jsonc                  # Cloudflare Worker config
├─ scripts/
│  └─ seo.mjs                      # Per-route title/canonical for /p/ pages
├─ public/
│  ├─ vela_logo.png                # App logo (also favicon)
│  └─ _headers                     # Security and cache headers
├─ src/
│  ├─ main.ts                      # Vue entry
│  ├─ App.vue                      # Root layout
│  ├─ env.d.ts                     # Vite/Vue type shims
│  ├─ index.css                    # Theme tokens, glass utilities
│  ├─ i18n.ts                      # EN/ID messages + SEO meta
│  ├─ router/
│  │  └─ index.ts                  # vue-router routes
│  ├─ components/
│  │  ├─ Navbar.vue
│  │  ├─ Footer.vue
│  │  └─ GooglePlayButton.vue
│  └─ pages/
│     ├─ Home.vue                  # Landing page
│     ├─ PrivacyPolicy.vue
│     └─ TermsOfService.vue
└─ .github/workflows/deploy-worker.yml
```

## Updating Content

- **Play Store link** — the URL is defined as `PLAY_STORE_URL` in `src/i18n.ts`
  and imported by the Navbar, Footer, and Google Play button. Update it in one
  place if the package ID changes.
- **Features and copy** — all UI strings (home, nav, footer, legal) live in
  `src/i18n.ts` under `messages.en` and `messages.id`. Edit both languages.
- **Language** — the EN/ID toggle is in the Navbar. The choice is stored under
  the `vela-lang` localStorage key, and English is the default.
- **Brand colors** — the palette is defined in the `@theme` block in
  `src/index.css` (`--color-vela-navy`, `--color-vela-cyan`, `--color-vela-blue`,
  plus the `--color-primary-*` scale).
- **Logo** — replace `public/vela_logo.png`. The source file is
  `assets/branding/vela_logo.png` in the `vela-browser` Android repository.
- **Legal text** — the sections live in `src/i18n.ts` (`privacy.*` and
  `terms.*`) and render in `src/pages/PrivacyPolicy.vue` /
  `src/pages/TermsOfService.vue`. Bump `LAST_UPDATED` when the text changes.
- **Per-route SEO** — `scripts/seo.mjs` writes a static `index.html` for each
  legal route so the title and canonical stay correct for crawlers.

## Notes

- `dist/` and `node_modules/` are gitignored.
- This site does not serve `app-ads.txt` because the app has no advertising SDK.
