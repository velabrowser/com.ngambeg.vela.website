import React from 'react';

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.ngambeg.vela';

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-slate-200/80 bg-white/70 backdrop-blur-md pt-12 pb-8 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-100">
          {/* Logo & Brand Info */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl overflow-hidden shadow-xs border border-slate-200 bg-vela-navy">
              <img src="/vela_logo.png" alt="Vela Browser Icon" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="font-extrabold text-sm sm:text-base text-slate-900 tracking-tight">
                Vela Browser
              </div>
              <div className="text-xs text-slate-500">
                A privacy-first browser by Ngambeg Cyber Media
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-600">
            <button
              onClick={() => onNavigate('/')}
              className="hover:text-cyan-600 transition-colors cursor-pointer"
            >
              Home
            </button>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-600 transition-colors"
            >
              Google Play
            </a>
            <button
              onClick={() => onNavigate('/p/privacy-policy')}
              className="hover:text-cyan-600 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => onNavigate('/p/terms-of-service')}
              className="hover:text-cyan-600 transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
            <a
              href="https://www.ngambeg.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-600 transition-colors"
            >
              ngambeg.com
            </a>
            <a
              href="mailto:support@ngambeg.com"
              className="hover:text-cyan-600 transition-colors"
            >
              support@ngambeg.com
            </a>
          </div>
        </div>

        <div className="pt-6 text-center text-xs text-slate-500">
          <p>&copy; 2026 Ngambeg Cyber Media (ngambeg.com). All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
