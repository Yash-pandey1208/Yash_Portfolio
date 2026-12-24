import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const NAV_LINKS = [
  { name: 'About', href: '#about', sectionId: 'about' },
  { name: 'Skills', href: '#skills', sectionId: 'skills' },
  { name: 'Projects', href: '#projects', sectionId: 'projects' },
  { name: 'Certifications', href: '#certifications', sectionId: 'certifications' },
  { name: 'Contact', href: '#contact', sectionId: 'contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 140;
      let current = '';

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            current = link.sectionId;
            break;
          }
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#0B0D11]/92 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-[#0B0D11]/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line display wordmark */}
        <a
          id="navbar-brand-logo"
          href="#hero"
          className="font-display text-lg font-bold tracking-tight text-[#F3F5F8] hover:text-[#E5A93B] transition-colors whitespace-nowrap shrink-0"
        >
          {PERSONAL_INFO.name}
        </a>

        {/* Zone 2: Clean single-line typography navigation */}
        <nav
          id="desktop-nav-menu"
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.sectionId;
            return (
              <a
                key={link.sectionId}
                id={`nav-link-${link.sectionId}`}
                href={link.href}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#F3F5F8]'
                    : 'text-[#8893A5] hover:text-[#F3F5F8]'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#E5A93B]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action on desktop, menu toggle on mobile */}
        <div className="flex items-center shrink-0">
          <a
            id="nav-cta-contact-btn"
            href="#contact"
            className="hidden md:inline-flex items-center justify-center px-4 py-2 rounded-md bg-[#E5A93B] hover:bg-[#F0BA52] text-[#0B0D11] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            Get in Touch
          </a>

          <button
            id="mobile-menu-toggle-btn"
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#F3F5F8] hover:bg-white/[0.06] border border-white/[0.08] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#0F1218] border-b border-white/[0.08] px-5 pt-3 pb-6"
          >
            <div className="flex flex-col divide-y divide-white/[0.06]">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.sectionId;
                return (
                  <a
                    key={`mobile-${link.sectionId}`}
                    id={`mobile-nav-link-${link.sectionId}`}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`py-3.5 text-base font-medium transition-colors flex items-center justify-between ${
                      isActive
                        ? 'text-[#E5A93B]'
                        : 'text-[#B4BCC8] hover:text-[#F3F5F8]'
                    }`}
                  >
                    <span>{link.name}</span>
                  </a>
                );
              })}
            </div>
            <div className="pt-5">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center py-3 px-4 rounded-md bg-[#E5A93B] hover:bg-[#F0BA52] text-[#0B0D11] text-sm font-semibold transition-colors"
              >
                Get in Touch
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
