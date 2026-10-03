import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.ngambeg.vela';

export default function Navbar({ currentPath = '/', onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Privacy Policy', path: '/p/privacy-policy' },
    { label: 'Terms of Service', path: '/p/terms-of-service' },
  ];

  const handleNav = (path) => {
    setMobileMenuOpen(false);
    if (onNavigate) onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-50 glass-nav transition-all duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between">
        {/* Brand Logo & Title */}
        <button
          onClick={() => handleNav('/')}
          className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none"
        >
          <div className="relative w-10 h-10 rounded-xl overflow-hidden shadow-sm border border-cyan-500/20 group-hover:scale-105 transition-transform duration-200 bg-vela-navy">
            <img
              src="/vela_logo.png"
              alt="Vela Browser Icon"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-base sm:text-lg text-slate-900 tracking-tight leading-tight">
              Vela Browser
            </span>
            <span className="text-[11px] text-cyan-600 font-semibold tracking-wide uppercase">
              Privacy First
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const active = currentPath === item.path;
            return (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                className={`text-sm font-semibold transition-colors cursor-pointer relative py-1 ${
                  active ? 'text-cyan-700 font-bold' : 'text-slate-600 hover:text-cyan-600'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-600 rounded-full" />
                )}
              </button>
            );
          })}

          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white gradient-brand shadow-md shadow-cyan-600/20 hover:shadow-lg hover:shadow-cyan-600/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
          >
            <span>Get App</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 active:bg-slate-200 transition-colors focus:outline-none"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer / Slide-down Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-xl px-4 py-5 shadow-xl animate-fade-up">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const active = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => handleNav(item.path)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-left font-semibold text-sm transition-colors ${
                    active ? 'bg-cyan-50 text-cyan-700' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="w-2 h-2 rounded-full bg-cyan-600" />}
                </button>
              );
            })}

            <div className="pt-3 mt-2 border-t border-slate-100">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-bold text-white gradient-brand shadow-md shadow-cyan-600/25 active:scale-[0.98] transition-all"
              >
                <span>Download on Google Play</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
