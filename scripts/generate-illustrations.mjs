// Generates the flat-vector illustrations used on the home page into
// public/illustrations/*.svg. Run: node scripts/generate-illustrations.mjs
// Every drawing shares one style: navy outline, solid blue/cyan fills, no
// gradients, no text. Edit the DRAWINGS map to change a picture.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = resolve(dirname(fileURLToPath(import.meta.url)), '../public/illustrations');
mkdirSync(OUT, { recursive: true });

const NAVY = '#0B1220';
const BLUE = '#2563EB';
const CYAN = '#22D3EE';
const GRAY = '#E2E8F0';
const WHITE = '#FFFFFF';

const svg = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" fill="none">
${body}
</svg>`;

const S = `stroke="${NAVY}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`;

const DRAWINGS = {
  // Browser window + shield in front
  '01-hero': `
  <rect x="28" y="48" width="184" height="130" rx="14" fill="${WHITE}" ${S}/>
  <path d="M28 78h184" stroke="${NAVY}" stroke-width="5"/>
  <circle cx="46" cy="63" r="4" fill="${GRAY}"/>
  <circle cx="62" cy="63" r="4" fill="${GRAY}"/>
  <path d="M50 96h70M50 114h96M50 132h56" stroke="${GRAY}" stroke-width="7" stroke-linecap="round"/>
  <path d="M120 118l44 18v30c0 26-20 42-44 52-24-10-44-26-44-52v-30l44-18z" fill="${CYAN}" ${S}/>
  <path d="M100 172l14 14 28-30" stroke="${NAVY}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,

  // Shield deflecting ad blocks
  '02-adblock': `
  <path d="M120 42l58 22v40c0 36-26 58-58 70-32-12-58-34-58-70V64l58-22z" fill="${BLUE}" ${S}/>
  <g fill="${WHITE}" ${S}>
    <rect x="30" y="60" width="34" height="22" rx="6"/>
    <rect x="176" y="60" width="34" height="22" rx="6"/>
    <rect x="22" y="106" width="34" height="22" rx="6"/>
    <rect x="184" y="106" width="34" height="22" rx="6"/>
    <rect x="30" y="152" width="34" height="22" rx="6"/>
    <rect x="176" y="152" width="34" height="22" rx="6"/>
  </g>
  <path d="M44 71l6 6M188 71l6 6M36 117l8 8M192 117l8 8M44 163l6 6M188 163l6 6" stroke="${NAVY}" stroke-width="4" stroke-linecap="round"/>`,

  // Padlocked envelope over a dotted route phone -> server
  '03-dns': `
  <path d="M34 60h44a10 10 0 0 1 10 10v96" stroke="${CYAN}" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round"/>
  <path d="M156 60h44a10 10 0 0 1 10 10v96" stroke="${CYAN}" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round" transform="scale(-1,1) translate(-360,0)"/>
  <rect x="88" y="30" width="64" height="46" rx="8" fill="${WHITE}" ${S}/>
  <path d="M88 38l32 22 32-22" stroke="${NAVY}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="106" y="76" width="28" height="24" rx="6" fill="${CYAN}" ${S}/>
  <path d="M112 76v-6a8 8 0 0 1 16 0v6" stroke="${NAVY}" stroke-width="5"/>
  <rect x="34" y="140" width="44" height="66" rx="8" fill="${WHITE}" ${S}/>
  <path d="M46 156h20M46 170h20M46 184h14" stroke="${GRAY}" stroke-width="5" stroke-linecap="round"/>
  <rect x="162" y="150" width="44" height="56" rx="6" fill="${WHITE}" ${S}/>
  <circle cx="172" cy="166" r="3" fill="${BLUE}"/>
  <circle cx="184" cy="166" r="3" fill="${BLUE}"/>
  <circle cx="196" cy="166" r="3" fill="${BLUE}"/>
  <path d="M170 182h28M170 192h28" stroke="${GRAY}" stroke-width="5" stroke-linecap="round"/>`,

  // Curtain-covered tab with a padlock
  '04-private': `
  <rect x="28" y="52" width="184" height="136" rx="14" fill="${WHITE}" ${S}/>
  <path d="M28 82h184" stroke="${NAVY}" stroke-width="5"/>
  <path d="M120 96v78" stroke="${NAVY}" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round"/>
  <path d="M66 96c0 0 14 30 0 78M66 96c0 0-14 30 0 78" fill="${BLUE}" stroke="${NAVY}" stroke-width="5"/>
  <path d="M66 96v78" stroke="${NAVY}" stroke-width="4"/>
  <path d="M174 96c0 0 14 30 0 78M174 96c0 0-14 30 0 78" fill="${BLUE}" stroke="${NAVY}" stroke-width="5"/>
  <path d="M174 96v78" stroke="${NAVY}" stroke-width="4"/>
  <rect x="102" y="128" width="36" height="28" rx="6" fill="${CYAN}" ${S}/>
  <path d="M109 128v-7a11 11 0 0 1 22 0v7" stroke="${NAVY}" stroke-width="5"/>`,

  // 2x3 grid of site tiles
  '05-quickaccess': `
  <g ${S}>
    <rect x="40" y="44" width="46" height="46" rx="12" fill="${CYAN}"/>
    <rect x="98" y="44" width="46" height="46" rx="12" fill="${WHITE}"/>
    <rect x="156" y="44" width="46" height="46" rx="12" fill="${WHITE}"/>
    <rect x="40" y="102" width="46" height="46" rx="12" fill="${WHITE}"/>
    <rect x="98" y="102" width="46" height="46" rx="12" fill="${BLUE}"/>
    <rect x="156" y="102" width="46" height="46" rx="12" fill="${WHITE}"/>
    <rect x="40" y="160" width="46" height="46" rx="12" fill="${WHITE}"/>
    <rect x="98" y="160" width="46" height="46" rx="12" fill="${WHITE}"/>
    <rect x="156" y="160" width="46" height="46" rx="12" fill="${CYAN}"/>
  </g>
  <g fill="${NAVY}">
    <circle cx="63" cy="67" r="6"/>
    <circle cx="121" cy="125" r="6"/>
    <circle cx="179" cy="183" r="6"/>
  </g>
  <path d="M54 120h18M112 178h18" stroke="${GRAY}" stroke-width="5" stroke-linecap="round"/>`,

  // Reader page with moon
  '06-reader': `
  <rect x="56" y="32" width="128" height="176" rx="12" fill="${WHITE}" ${S}/>
  <path d="M76 60h88M76 80h88M76 100h64M76 126h88M76 146h88M76 166h52" stroke="${GRAY}" stroke-width="7" stroke-linecap="round"/>
  <circle cx="160" cy="52" r="18" fill="${CYAN}" ${S}/>
  <path d="M166 42a14 14 0 1 0 8 20 12 12 0 0 1-8-20z" fill="${NAVY}"/>`,

  // Two language bubbles + globe
  '07-translate': `
  <circle cx="120" cy="118" r="52" fill="${WHITE}" ${S}/>
  <path d="M68 118h104M120 66c16 16 16 88 0 104M120 66c-16 16-16 88 0 104" stroke="${NAVY}" stroke-width="4"/>
  <path d="M28 84h56a10 10 0 0 1 10 10v28a10 10 0 0 1-10 10H56l-12 14v-14h-6a10 10 0 0 1-10-10V94a10 10 0 0 1 10-10z" fill="${BLUE}" ${S}/>
  <path d="M40 100h34M40 114h24" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>
  <path d="M156 132h56a10 10 0 0 1 10 10v28a10 10 0 0 1-10 10h-6v14l-12-14h-38a10 10 0 0 1-10-10v-28a10 10 0 0 1 10-10z" fill="${CYAN}" ${S}/>
  <path d="M168 148h34M168 162h22" stroke="${NAVY}" stroke-width="5" stroke-linecap="round"/>`,

  // Autofill form
  '08-autofill': `
  <rect x="44" y="36" width="152" height="168" rx="14" fill="${WHITE}" ${S}/>
  <g ${S}>
    <rect x="64" y="60" width="112" height="30" rx="8" fill="${GRAY}"/>
    <rect x="64" y="104" width="112" height="30" rx="8" fill="${GRAY}"/>
    <rect x="64" y="148" width="112" height="30" rx="8" fill="${CYAN}"/>
  </g>
  <path d="M74 75h34M74 119h44" stroke="${WHITE}" stroke-width="6" stroke-linecap="round"/>
  <path d="M100 163h48" stroke="${WHITE}" stroke-width="6" stroke-linecap="round"/>
  <path d="M148 150l10 10 20-22" stroke="${BLUE}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,

  // Folder + progress ring
  '09-downloads': `
  <path d="M44 76h52l14 16h86a10 10 0 0 1 10 10v78a10 10 0 0 1-10 10H44a10 10 0 0 1-10-10V86a10 10 0 0 1 10-10z" fill="${WHITE}" ${S}/>
  <circle cx="120" cy="140" r="34" fill="${CYAN}" ${S}/>
  <path d="M120 106a34 34 0 0 1 30 50" stroke="${BLUE}" stroke-width="8" stroke-linecap="round"/>
  <path d="M120 126v20M110 138l10 10 10-10" stroke="${NAVY}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,

  // Magnet + torrent cards
  '10-torrent': `
  <path d="M78 44v56a42 42 0 0 0 84 0V44h-30v56a12 12 0 0 1-24 0V44H78z" fill="${CYAN}" ${S}/>
  <path d="M78 44h30v22H78zM132 44h30v22h-30z" fill="${BLUE}" ${S}/>
  <g ${S}>
    <rect x="52" y="168" width="70" height="34" rx="8" fill="${WHITE}"/>
    <rect x="126" y="168" width="70" height="34" rx="8" fill="${WHITE}"/>
  </g>
  <path d="M64 178v14M74 178v14M84 178v14" stroke="${GRAY}" stroke-width="5" stroke-linecap="round"/>
  <path d="M144 178l12 7-12 7v-14z" fill="${BLUE}"/>
  <path d="M166 178v14M176 178v14" stroke="${GRAY}" stroke-width="5" stroke-linecap="round"/>`,

  // Puzzle piece into toolbar
  '11-addons': `
  <rect x="36" y="44" width="168" height="34" rx="10" fill="${WHITE}" ${S}/>
  <circle cx="58" cy="61" r="5" fill="${GRAY}"/>
  <circle cx="76" cy="61" r="5" fill="${GRAY}"/>
  <circle cx="94" cy="61" r="5" fill="${GRAY}"/>
  <path d="M120 96h44a12 12 0 0 1 12 12v22h10a12 12 0 0 1 0 24h-10v22a12 12 0 0 1-12 12h-22v10a12 12 0 0 1-24 0v-10H96a12 12 0 0 1-12-12v-22H74a12 12 0 0 1 0-24h10v-22a12 12 0 0 1 12-12h24z" fill="${CYAN}" ${S} transform="translate(-24,-14)"/>
  <path d="M60 150h24M104 150h24M60 168h20" stroke="${GRAY}" stroke-width="6" stroke-linecap="round"/>`,

  // QR scan
  '12-qr': `
  <g ${S}>
    <rect x="36" y="36" width="60" height="60" rx="10" fill="${CYAN}"/>
    <rect x="144" y="36" width="60" height="60" rx="10" fill="${WHITE}"/>
    <rect x="36" y="144" width="60" height="60" rx="10" fill="${WHITE}"/>
  </g>
  <rect x="54" y="54" width="24" height="24" rx="6" fill="${NAVY}"/>
  <rect x="162" y="54" width="24" height="24" rx="6" fill="${GRAY}"/>
  <rect x="54" y="162" width="24" height="24" rx="6" fill="${GRAY}"/>
  <g fill="${NAVY}">
    <rect x="146" y="146" width="16" height="16" rx="4"/>
    <rect x="170" y="146" width="16" height="16" rx="4"/>
    <rect x="146" y="170" width="16" height="16" rx="4"/>
    <rect x="170" y="170" width="16" height="16" rx="4"/>
  </g>
  <path d="M120 24v44M120 172v44" stroke="${BLUE}" stroke-width="6" stroke-linecap="round"/>
  <path d="M24 120h44M172 120h44" stroke="${BLUE}" stroke-width="6" stroke-linecap="round"/>`,

  // Sun / moon + gear
  '13-theme': `
  <circle cx="86" cy="92" r="34" fill="${CYAN}" ${S}/>
  <g stroke="${NAVY}" stroke-width="5" stroke-linecap="round">
    <path d="M86 40v-10M86 154v-10M128 92h10M34 92h10M114 64l8-8M58 128l-8 8M114 120l8 8M58 56l-8-8"/>
  </g>
  <path d="M158 118a30 30 0 1 0 22-50 24 24 0 1 1-22 50z" fill="${WHITE}" ${S}/>
  <circle cx="170" cy="176" r="24" fill="${WHITE}" ${S}/>
  <circle cx="170" cy="176" r="8" fill="${BLUE}" ${S}/>
  <path d="M170 146v-8M170 214v-8M200 176h8M132 176h8M192 154l6-6M142 198l-6 6M192 198l6 6M142 154l-6-6" stroke="${NAVY}" stroke-width="5" stroke-linecap="round"/>`,

  // Compare: check stack vs plain stack
  '14-compare': `
  <g ${S}>
    <rect x="30" y="44" width="80" height="152" rx="12" fill="${WHITE}"/>
    <rect x="130" y="44" width="80" height="152" rx="12" fill="${GRAY}"/>
  </g>
  <g stroke="${BLUE}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M44 76l6 6 10-12M44 116l6 6 10-12M44 156l6 6 10-12"/>
  </g>
  <g fill="${NAVY}">
    <circle cx="148" cy="76" r="5"/>
    <circle cx="148" cy="116" r="5"/>
    <circle cx="148" cy="156" r="5"/>
  </g>
  <path d="M72 76h24M72 116h24M72 156h24M176 76h20M176 116h20M176 156h20" stroke="${GRAY}" stroke-width="5" stroke-linecap="round"/>
  <path d="M176 76h20M176 116h20M176 156h20" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>
  <path d="M172 72h28M172 112h28M172 152h28" stroke="#CBD5E1" stroke-width="5" stroke-linecap="round"/>`,
};

let count = 0;
for (const [name, body] of Object.entries(DRAWINGS)) {
  writeFileSync(`${OUT}/${name}.svg`, svg(body));
  count++;
}
console.log(`${count} illustrations written to public/illustrations/`);
