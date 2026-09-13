import React from 'react';
import { ShieldCheck, ArrowLeft } from 'lucide-react';

export default function PrivacyPolicy({ onNavigate }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <button
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-700 hover:text-cyan-800 mb-8 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </button>

      <div className="glass-card rounded-3xl p-6 sm:p-12 shadow-sm border border-slate-200/90">
        <header className="border-b border-slate-200/80 pb-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg overflow-hidden border border-slate-200 bg-vela-navy">
              <img src="/vela_logo.png" alt="Vela Browser Icon" className="w-full h-full object-cover" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-700 bg-cyan-50 px-2.5 py-1 rounded-md">
              Legal &amp; Privacy
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            <strong>Application:</strong> Vela Browser &bull;{' '}
            <strong>Developer:</strong> Ngambeg Cyber Media (dibumi.com) &bull;{' '}
            <strong>Effective Date:</strong> September 13, 2026
          </p>
        </header>

        {/* Notice summary */}
        <div className="flex items-start gap-3 p-4 sm:p-5 rounded-2xl bg-cyan-50/70 border border-cyan-500/20 text-cyan-950 text-sm leading-relaxed mb-8">
          <ShieldCheck className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />
          <div>
            <strong>Summary:</strong> Vela Browser is a privacy-first web browser. Your bookmarks,
            history, tabs, downloads, and settings are stored on your device. We do not operate an
            account system, we do not run analytics, and we do not collect or sell your browsing
            data.
          </div>
        </div>

        <div className="space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              1. Information Collection and Storage
            </h2>
            <p>
              Vela Browser stores the data you create while browsing locally on your device. This
              includes bookmarks, browsing history, open tabs, downloads, torrent records, saved
              filter lists, proxy and DNS profiles, and application settings. This data is held in
              the app's private storage (a local database and preferences store) and is not
              transmitted to us.
            </p>
            <p className="mt-2">
              We do not require registration, login credentials, an email address, or access to any
              of your existing accounts.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              2. Network Features (VPN, DNS, and Proxy)
            </h2>
            <p>
              Vela includes optional network privacy features that you control:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-slate-600">
              <li>
                <strong>VPN &amp; Network Shield</strong> &mdash; a WireGuard tunnel routed through
                Cloudflare WARP. When enabled, your traffic passes through Cloudflare's network and
                is subject to Cloudflare's privacy policy.
              </li>
              <li>
                <strong>Secure DNS</strong> &mdash; DNS-over-HTTPS queries sent to the resolver you
                choose (for example Cloudflare, Google, AdGuard, Quad9, or a custom provider).
              </li>
              <li>
                <strong>In-Browser Proxy</strong> &mdash; optional per-tab routing through a proxy
                server that you configure yourself.
              </li>
            </ul>
            <p className="mt-2">
              We do not log, store, or inspect the websites you visit through these features. Any
              third-party resolver, VPN endpoint, or proxy server you select processes your traffic
              under its own terms and privacy policy.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              3. Content Blocking and Filter Lists
            </h2>
            <p>
              Vela blocks ads and trackers using uBlock Origin together with public filter lists.
              Filter lists are downloaded from their public distribution sources and cached on your
              device. The websites you visit are matched against these lists locally; your browsing
              activity is never sent to us for filtering.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              4. Device Permissions
            </h2>
            <p>
              Vela requests permissions only when a feature needs them, and you may deny any request:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-slate-600">
              <li>
                <strong>Camera</strong> &mdash; to scan QR codes into the address bar.
              </li>
              <li>
                <strong>Location</strong> &mdash; only if you allow a website to request your
                location.
              </li>
              <li>
                <strong>Notifications</strong> &mdash; for download and torrent progress.
              </li>
              <li>
                <strong>Storage</strong> &mdash; to save downloaded files to your Downloads folder
                and to export or import backups.
              </li>
              <li>
                <strong>VPN service</strong> &mdash; to run the Network Shield tunnel that you turn
                on yourself.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              5. Third-Party Services and Advertising
            </h2>
            <p>
              Vela Browser contains <strong>no advertising SDKs</strong> and{' '}
              <strong>no third-party analytics</strong>. The app is built on Mozilla's GeckoView web
              engine, and the optional Network Shield uses Cloudflare's WARP service. These
              components are governed by their respective providers' policies.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              6. Children's Privacy
            </h2>
            <p>
              Vela Browser is not directed at children under the age of 13. We do not knowingly
              collect personal information from children. Because browsing data stays on your device,
              parents and guardians remain in control of what is stored locally.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              7. Security of Your Data
            </h2>
            <p>
              Your browsing data never leaves your device unless you export a backup yourself.
              Security therefore depends on the physical security and access controls of your device.
              We recommend keeping your device lock screen enabled.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              8. Changes to This Privacy Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes will be published on
              this page (
              <a
                href="https://vela.dibumi.com/p/privacy-policy"
                className="text-cyan-700 underline font-medium break-all"
              >
                https://vela.dibumi.com/p/privacy-policy
              </a>
              ) with a revised effective date.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              9. Contact Information
            </h2>
            <p>
              If you have questions, feedback, or concerns regarding this Privacy Policy, please
              contact us at:
            </p>
            <p className="mt-1">
              <strong>Email:</strong>{' '}
              <a
                href="mailto:support@dibumi.com"
                className="text-cyan-700 underline font-medium"
              >
                support@dibumi.com
              </a>
              <br />
              <strong>Website:</strong>{' '}
              <a
                href="https://www.dibumi.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-700 underline font-medium"
              >
                https://www.dibumi.com
              </a>
              <br />
              <strong>Developer:</strong> Ngambeg Cyber Media
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
