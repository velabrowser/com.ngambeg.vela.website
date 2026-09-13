import React, { useState } from 'react';
import {
  Shield,
  ShieldCheck,
  ShieldAlert,
  Ban,
  Cookie,
  Lock,
  KeyRound,
  Network,
  Globe,
  Route,
  Magnet,
  HardDriveDownload,
  BookOpen,
  EyeOff,
  PictureInPicture2,
  QrCode,
  Sparkles,
  ArrowRight,
  WifiOff,
  Blocks,
  Radio,
  Inbox,
  SlidersHorizontal,
  Trash2,
  Database,
  CircleCheck,
} from 'lucide-react';
import GooglePlayButton from '../components/GooglePlayButton';

const WEIGHTS = {
  contentBlock: 30,
  secureDns: 25,
  vpnShield: 25,
  httpsOnly: 12,
  proxy: 8,
};

function ProtectionToggle({ icon: Icon, label, detail, enabled, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={enabled}
      className={`w-full flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
        enabled
          ? 'bg-cyan-50/70 border-cyan-500/40 shadow-xs'
          : 'bg-white border-slate-200 hover:border-slate-300'
      }`}
    >
      <span
        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
          enabled ? 'bg-cyan-600 text-white' : 'bg-slate-100 text-slate-500'
        }`}
      >
        <Icon className="w-4.5 h-4.5" />
      </span>
      <span className="flex-1 min-w-0">
        <span className="block text-sm font-bold text-slate-900 leading-tight">{label}</span>
        <span className="block text-[11px] text-slate-500 leading-tight mt-0.5 truncate">
          {detail}
        </span>
      </span>
      <span
        className={`relative w-11 h-6 rounded-full shrink-0 transition-colors duration-200 ${
          enabled ? 'bg-cyan-600' : 'bg-slate-300'
        }`}
      >
        <span
          className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-all duration-200 ${
            enabled ? 'left-[22px]' : 'left-0.5'
          }`}
        />
      </span>
    </button>
  );
}

export default function Home({ onNavigate }) {
  const [contentBlock, setContentBlock] = useState(true);
  const [secureDns, setSecureDns] = useState(true);
  const [vpnShield, setVpnShield] = useState(true);
  const [httpsOnly, setHttpsOnly] = useState(false);
  const [proxy, setProxy] = useState(false);
  const [requests, setRequests] = useState(80);

  const score =
    (contentBlock ? WEIGHTS.contentBlock : 0) +
    (secureDns ? WEIGHTS.secureDns : 0) +
    (vpnShield ? WEIGHTS.vpnShield : 0) +
    (httpsOnly ? WEIGHTS.httpsOnly : 0) +
    (proxy ? WEIGHTS.proxy : 0);

  const blockedTrackers = contentBlock ? Math.round(requests * 0.42) : 0;
  const encryptedQueries = secureDns ? requests : 0;

  const scoreTip =
    score >= 90
      ? 'Excellent. Ads, trackers, and DNS snooping are all covered on this page.'
      : score >= 65
        ? 'Solid baseline. Turn on HTTPS-Only and the network shield for full coverage.'
        : 'Minimal protection. Enable content blocking and secure DNS to stop trackers.';

  const features = [
    {
      icon: Globe,
      title: 'GeckoView Engine',
      description:
        'Powered by the same Gecko engine as Firefox. Modern web standards, smooth scrolling, and hardware-accelerated rendering on every page.',
    },
    {
      icon: Shield,
      title: 'Built-in Content Blocking',
      description:
        'uBlock Origin ships inside the app and works the moment you install it. Block ads, trackers, and annoyances with regional and privacy filter lists.',
    },
    {
      icon: Lock,
      title: 'Encrypted Secure DNS',
      description:
        'DNS-over-HTTPS by default. Pick Cloudflare, Google, AdGuard, Quad9, or a custom resolver, and keep your queries away from your network provider.',
    },
    {
      icon: Network,
      title: 'VPN & Network Shield',
      description:
        'A WireGuard tunnel through Cloudflare WARP, with automatic fallback to a DNS Shield when UDP is blocked, so your connection never drops.',
    },
    {
      icon: Route,
      title: 'In-Browser Proxy',
      description:
        'Route a single tab through HTTP, HTTPS, SOCKS4, or SOCKS5. It lives inside the browser, so it needs no VPN permission and never disconnects your other VPN apps.',
    },
    {
      icon: Magnet,
      title: 'Torrents & Downloads',
      description:
        'A built-in libtorrent4j engine for magnet links and .torrent files, plus a chunked download manager that writes straight to your Downloads folder.',
    },
  ];

  const extras = [
    { icon: BookOpen, label: 'Reader Mode' },
    { icon: EyeOff, label: 'Private Tabs' },
    { icon: PictureInPicture2, label: 'Picture-in-Picture' },
    { icon: Radio, label: 'Background Audio' },
    { icon: QrCode, label: 'QR Scanner' },
    { icon: Inbox, label: 'Bookmarks & History' },
    { icon: HardDriveDownload, label: 'Encrypted Backup' },
    { icon: SlidersHorizontal, label: 'Trusted Sites' },
  ];

  const trustPoints = [
    { icon: Ban, title: 'No ads', detail: 'Nothing to click, nothing tracked.' },
    { icon: WifiOff, title: 'No accounts', detail: 'Install and browse. No sign-up.' },
    { icon: Cookie, title: 'No telemetry', detail: 'Your browsing stays on device.' },
    { icon: Database, title: 'Local data', detail: 'Bookmarks, history, tabs stay local.' },
  ];

  return (
    <div className="relative">
      {/* Ambient background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[520px] bg-radial from-cyan-500/12 via-blue-400/6 to-transparent pointer-events-none -z-10" />

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-20 pb-16 text-center">
        {/* Floating App Icon Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-50/80 border border-cyan-500/25 shadow-xs mb-8">
          <div className="w-5 h-5 rounded-md overflow-hidden shrink-0">
            <img src="/vela_logo.png" alt="Vela Browser Icon" className="w-full h-full object-cover" />
          </div>
          <span className="text-xs font-bold text-cyan-800 tracking-wide uppercase">
            Official Android App
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15] max-w-4xl mx-auto mb-6">
          A calmer way to{' '}
          <span className="bg-gradient-to-r from-cyan-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
            browse the web
          </span>
          .
        </h1>

        <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
          Vela is a privacy-first Android browser with content blocking, encrypted DNS, and a
          WireGuard network shield built right in. No accounts, no ads, no telemetry.
        </p>

        {/* Hero CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto sm:max-w-none">
          <GooglePlayButton variant="dark" className="w-full sm:w-auto justify-center" />
          <a
            href="#shield-preview"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-700 font-bold text-sm shadow-sm border border-slate-200 transition-all hover:border-slate-300"
          >
            <span>See the shield in action</span>
            <ArrowRight className="w-4 h-4 text-cyan-600" />
          </a>
        </div>
      </section>

      {/* Interactive Shield Preview */}
      <section id="shield-preview" className="max-w-4xl mx-auto px-4 sm:px-6 pb-20">
        <div className="glass-card rounded-3xl p-6 sm:p-10 shadow-xl shadow-slate-200/50 relative overflow-hidden border border-slate-200/90">
          {/* Mock browser chrome */}
          <div className="flex items-center gap-3 mb-6 pb-5 border-b border-slate-100">
            <div className="hidden sm:flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
            </div>
            <div className="flex-1 flex items-center gap-2 px-3.5 py-2 rounded-full bg-slate-100/90 border border-slate-200/80 min-w-0">
              <Lock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="text-xs sm:text-sm text-slate-600 truncate">https://news.example.com</span>
              <span className="hidden sm:inline-flex items-center gap-1 ml-auto px-2 py-0.5 rounded-md text-[10px] font-bold text-cyan-700 bg-cyan-100/80 shrink-0">
                <ShieldCheck className="w-3 h-3" />
                Protected
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-cyan-50 text-cyan-600">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-base sm:text-lg">
                  Shield Simulator
                </h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  Toggle the protections Vela applies while you browse
                </p>
              </div>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold text-cyan-700 bg-cyan-50">
              <Sparkles className="w-3.5 h-3.5" />
              Live
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Controls */}
            <div className="space-y-3">
              <ProtectionToggle
                icon={Shield}
                label="Content Blocking"
                detail="uBlock Origin, ads & trackers"
                enabled={contentBlock}
                onToggle={() => setContentBlock((v) => !v)}
              />
              <ProtectionToggle
                icon={Lock}
                label="Secure DNS"
                detail="DNS-over-HTTPS, encrypted queries"
                enabled={secureDns}
                onToggle={() => setSecureDns((v) => !v)}
              />
              <ProtectionToggle
                icon={Network}
                label="VPN & Network Shield"
                detail="WireGuard tunnel via Cloudflare WARP"
                enabled={vpnShield}
                onToggle={() => setVpnShield((v) => !v)}
              />
              <ProtectionToggle
                icon={KeyRound}
                label="HTTPS-Only Mode"
                detail="Upgrade every connection to HTTPS"
                enabled={httpsOnly}
                onToggle={() => setHttpsOnly((v) => !v)}
              />
              <ProtectionToggle
                icon={Route}
                label="In-Browser Proxy"
                detail="Per-tab SOCKS / HTTP routing"
                enabled={proxy}
                onToggle={() => setProxy((v) => !v)}
              />

              <div className="pt-2">
                <div className="flex justify-between text-xs sm:text-sm font-semibold mb-1.5">
                  <span className="text-slate-600">Requests on this page:</span>
                  <span className="text-slate-900 font-bold">{requests}</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="160"
                  step="4"
                  value={requests}
                  onChange={(e) => setRequests(Number(e.target.value))}
                  className="vela-range w-full bg-slate-200 cursor-pointer"
                />
              </div>
            </div>

            {/* Protection output */}
            <div className="p-6 sm:p-7 rounded-2xl gradient-navy text-white shadow-lg shadow-slate-900/25 flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-cyan-200 mb-1">
                  Protection Score
                </div>
                <div className="flex items-end gap-1">
                  <span className="text-4xl sm:text-5xl font-extrabold tracking-tight">{score}</span>
                  <span className="text-lg font-bold text-cyan-200/80 mb-1.5">/ 100</span>
                </div>
                <div className="mt-4 h-2 rounded-full bg-white/15 overflow-hidden">
                  <div
                    className="h-full rounded-full gradient-brand transition-all duration-300"
                    style={{ width: `${score}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 my-6 pt-5 border-t border-white/15">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] text-cyan-200 font-medium">
                    <Trash2 className="w-3.5 h-3.5" />
                    Trackers Blocked
                  </div>
                  <div className="text-lg sm:text-xl font-bold mt-0.5">{blockedTrackers}</div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] text-cyan-200 font-medium">
                    <Lock className="w-3.5 h-3.5" />
                    Queries Encrypted
                  </div>
                  <div className="text-lg sm:text-xl font-bold mt-0.5">{encryptedQueries}</div>
                </div>
              </div>

              <div className="text-xs text-cyan-50/90 leading-relaxed bg-black/20 p-3 rounded-xl flex items-start gap-2">
                {score >= 90 ? (
                  <CircleCheck className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                ) : (
                  <ShieldAlert className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                )}
                <span>{scoreTip}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {trustPoints.map((point) => {
            const Icon = point.icon;
            return (
              <div
                key={point.title}
                className="glass-card rounded-2xl p-4 sm:p-5 border border-slate-200/80 flex items-start gap-3"
              >
                <span className="w-9 h-9 rounded-xl bg-cyan-50 border border-cyan-500/20 text-cyan-600 flex items-center justify-center shrink-0">
                  <Icon className="w-4.5 h-4.5" />
                </span>
                <div>
                  <div className="font-bold text-sm text-slate-900">{point.title}</div>
                  <div className="text-xs text-slate-500 leading-snug mt-0.5">{point.detail}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-600 mb-2 block">
            Built for privacy
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Everything you need, nothing you don't
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Protection that works out of the box, with the power tools tucked away when you need
            them.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <div
                key={index}
                className="glass-card rounded-2xl p-6 sm:p-7 shadow-xs hover:shadow-lg hover:shadow-cyan-600/5 hover:-translate-y-1 transition-all duration-200 border border-slate-200/80 group"
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-50 border border-cyan-500/20 text-cyan-600 flex items-center justify-center mb-5 group-hover:bg-cyan-600 group-hover:text-white transition-colors duration-200">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">{feat.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{feat.description}</p>
              </div>
            );
          })}
        </div>

        {/* Extras */}
        <div className="mt-12">
          <div className="flex items-center gap-2 mb-5">
            <Blocks className="w-4 h-4 text-cyan-600" />
            <span className="text-sm font-bold text-slate-900">And the small things that matter</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {extras.map((extra) => {
              const Icon = extra.icon;
              return (
                <span
                  key={extra.label}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-slate-700 shadow-xs"
                >
                  <Icon className="w-4 h-4 text-cyan-600" />
                  {extra.label}
                </span>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 mb-12">
        <div className="rounded-3xl gradient-brand text-white p-8 sm:p-14 text-center shadow-xl shadow-cyan-700/20 relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4 text-white">
              Take back your browser
            </h3>
            <p className="text-sm sm:text-base text-cyan-50 mb-8 leading-relaxed">
              Free on Android phones and tablets. Blocking, encrypted DNS, and the network shield are
              on from day one.
            </p>
            <div className="flex justify-center">
              <GooglePlayButton variant="light" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
