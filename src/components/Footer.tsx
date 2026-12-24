import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="main-footer"
      aria-label="Footer"
      className="bg-[#08090C] border-t border-white/[0.08] py-12 text-[#9AA4B4]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand */}
          <div className="md:col-span-5 space-y-2.5">
            <a
              id="footer-brand-title"
              href="#hero"
              className="font-display text-lg font-bold text-[#F3F5F8] hover:text-[#E5A93B] transition-colors"
            >
              {PERSONAL_INFO.name}
            </a>
            <p className="text-sm text-[#8893A5] max-w-sm leading-relaxed">
              {PERSONAL_INFO.role} — applied machine learning, software engineering, and structured data systems.
            </p>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-xs text-[#8893A5]">Sections</p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-6 text-sm">
              <li>
                <a href="#about" className="text-[#B4BCC8] hover:text-[#F3F5F8] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#skills" className="text-[#B4BCC8] hover:text-[#F3F5F8] transition-colors">
                  Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="text-[#B4BCC8] hover:text-[#F3F5F8] transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#certifications" className="text-[#B4BCC8] hover:text-[#F3F5F8] transition-colors">
                  Certifications
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[#B4BCC8] hover:text-[#F3F5F8] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* External Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-xs text-[#8893A5]">Connect</p>
            <div className="flex flex-col gap-2 text-sm">
              <a
                href={PERSONAL_INFO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#B4BCC8] hover:text-[#F3F5F8] transition-colors w-fit"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#8893A5]" />
              </a>
              <a
                href={PERSONAL_INFO.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#B4BCC8] hover:text-[#F3F5F8] transition-colors w-fit"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#8893A5]" />
              </a>
              <a
                href={PERSONAL_INFO.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#B4BCC8] hover:text-[#F3F5F8] transition-colors w-fit"
              >
                <span>LeetCode</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#8893A5]" />
              </a>
              <a
                href={PERSONAL_INFO.links.email}
                className="text-[#B4BCC8] hover:text-[#E5A93B] transition-colors w-fit"
              >
                {PERSONAL_INFO.email}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8893A5]">
          <p id="footer-copyright-text">
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </p>

          <button
            id="footer-back-to-top-btn"
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[#B4BCC8] hover:text-[#E5A93B] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
