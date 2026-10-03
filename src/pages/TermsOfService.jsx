import React from 'react';
import { CircleAlert, ArrowLeft } from 'lucide-react';

export default function TermsOfService({ onNavigate }) {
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
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md">
              Terms &amp; Disclaimers
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
            Terms of Service
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            <strong>Application:</strong> Vela Browser &bull;{' '}
            <strong>Developer:</strong> Ngambeg Cyber Media (ngambeg.com) &bull;{' '}
            <strong>Effective Date:</strong> September 13, 2026
          </p>
        </header>

        {/* Disclaimer box */}
        <div className="flex items-start gap-3 p-4 sm:p-5 rounded-2xl bg-amber-50/80 border border-amber-500/25 text-amber-950 text-sm leading-relaxed mb-8">
          <CircleAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong>Important Disclaimer:</strong> Vela Browser is a general-purpose web browser. You
            are responsible for the websites you visit, the content you access, and the files you
            download. The developer does not control, endorse, or monitor third-party content.
          </div>
        </div>

        <div className="space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              1. Acceptance of Terms
            </h2>
            <p>
              By downloading, installing, or using the <strong>Vela Browser</strong> mobile
              application or visiting our website, you agree to be bound by these Terms of Service.
              If you do not agree with any part of these terms, you must not use the application.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              2. Nature of the Application
            </h2>
            <p>
              Vela Browser is a web browser built on Mozilla's GeckoView engine. It provides
              features including content blocking, encrypted DNS, an optional in-browser proxy,
              torrent transfers, and a download manager.
            </p>
            <p className="mt-2">
              These features are provided as tools. We do not guarantee that any website will load
              correctly, that blocking will be complete, or that any network feature will be
              available in every network environment.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              3. Acceptable Use
            </h2>
            <p>
              You agree to use the application lawfully and to comply with all applicable laws in
              your jurisdiction. You are solely responsible for:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-slate-600">
              <li>
                The websites you visit and the content you access or distribute through the browser.
              </li>
              <li>
                Downloads and torrent transfers, including ensuring you have the legal right to
                download or share any file.
              </li>
              <li>
                The proxy and DNS configurations you choose, and any third-party services you
                connect to.
              </li>
            </ul>
            <p className="mt-2">
              You must not use the application to infringe copyright, distribute malware, or engage
              in any activity that is illegal in your jurisdiction.
            </p>
            <p className="mt-2">
              The torrent feature is a plain BitTorrent client. Vela does not host, index, search
              for, or provide any torrent content, and it includes no torrent search engine or
              tracker catalog. You add magnet links and .torrent files yourself, and transfers never
              start on their own.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              4. License and Restrictions
            </h2>
            <p>
              We grant you a personal, revocable, non-exclusive, non-transferable license to use the
              application on your mobile devices for personal, non-commercial use in accordance with
              these Terms. You may not:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-slate-600">
              <li>Decompile, reverse engineer, or disassemble the application binaries.</li>
              <li>
                Distribute modified or repackaged copies of the application without prior written
                authorization.
              </li>
              <li>
                Use the application in a way that disrupts or abuses third-party services it
                connects to.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              5. Third-Party Content and Services
            </h2>
            <p>
              The application displays content from the open web and connects to third-party services
              you enable, such as DNS resolvers and filter list providers. Such
              content and services are subject to the terms and privacy policies of their respective
              owners. We are not responsible for third-party content, availability, or practices.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              6. DNS and Proxy Disclaimer
            </h2>
            <p>
              Network privacy features are provided as-is and may be blocked, throttled, or
              unavailable on some networks. No privacy tool can guarantee complete anonymity. You are
              responsible for understanding the trust model of any resolver or proxy endpoint
              you choose to use.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              7. Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by applicable law, the developer (Ngambeg Cyber Media)
              shall not be liable for any direct, indirect, incidental, special, or consequential
              damages resulting from the use or inability to use the application, including but not
              limited to data loss, device issues, or legal consequences arising from your use of the
              application.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              8. Termination and Updates
            </h2>
            <p>
              We reserve the right to modify, update, or discontinue the application (or any part
              thereof) with or without notice at any time. Continued use of the application after
              changes to these Terms constitutes acceptance of the revised Terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              9. Contact Information
            </h2>
            <p>
              For inquiries regarding these Terms of Service, please reach out via:
            </p>
            <p className="mt-1">
              <strong>Email:</strong>{' '}
              <a
                href="mailto:support@ngambeg.com"
                className="text-cyan-700 underline font-medium"
              >
                support@ngambeg.com
              </a>
              <br />
              <strong>Website:</strong>{' '}
              <a
                href="https://www.ngambeg.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-700 underline font-medium"
              >
                https://www.ngambeg.com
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
