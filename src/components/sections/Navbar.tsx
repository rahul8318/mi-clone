import React, { useState, useEffect } from 'react';
import { Sun, Sparkles, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Start', href: '#hero' },
    { name: 'My Note', href: '#letter' },
    { name: 'Hug Haven', href: '#world' },
    { name: 'Treat Jar', href: '#menu' },
    { name: 'Care Corner', href: '#carekit' },
    { name: 'Why You', href: '#reasons' },
    { name: 'Gift', href: '#surprise' },
    { name: 'Goodnight', href: '#final' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'py-2.5' : 'py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
        {/* Brand */}
        <a
          href="#hero"
          className={`flex items-center gap-2.5 px-3.5 py-2 rounded-full transition-all select-none ${
            isScrolled ? 'glass-panel shadow-sm' : 'bg-[#FCF7F0]/60 backdrop-blur-sm border border-[#E07A5F]/15'
          }`}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#E07A5F] to-[#F2A679] flex items-center justify-center shadow-sm">
            <Sun size={16} className="text-[#FFFDF8]" />
          </div>
          <span className="font-serif font-bold text-base sm:text-lg text-[#2D2422] tracking-tight whitespace-nowrap">
            Warmth & Quiet Magic
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-0.5 p-1.5 rounded-full glass-panel shadow-sm">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-3 py-1.5 rounded-full text-xs font-semibold text-[#2D2422]/75 hover:text-[#2D2422] hover:bg-[#F9D5BD]/50 transition-all whitespace-nowrap"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right Tag */}
        <div className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-[#2D2422]/90 bg-[#E6EFE8]/90 px-3.5 py-2 rounded-full border border-[#84A98C]/40 shadow-sm whitespace-nowrap">
          <Sparkles size={13} className="text-[#5F8467]" />
          <span>Just For You 🧡</span>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden w-10 h-10 rounded-full bg-[#F9D5BD]/60 text-[#2D2422] flex items-center justify-center transition-transform active:scale-95 border border-[#E07A5F]/20"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-panel mx-4 mt-2.5 p-4 rounded-3xl shadow-xl border border-[#E07A5F]/25">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-2xl text-sm font-semibold text-[#2D2422] hover:bg-[#F9D5BD]/50 transition-colors text-center"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
