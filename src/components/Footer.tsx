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
      className="bg-[#F7F4EE] border-t border-[#E4DDD1] py-12 text-[#4A4640]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-2.5">
            <a
              id="footer-brand-title"
              href="#hero"
              className="font-display text-xl font-semibold text-[#1C1B19] hover:text-[#1E4332] transition-colors"
            >
              {PERSONAL_INFO.name}
            </a>
            <p className="text-sm text-[#686259] max-w-sm leading-relaxed">
              {PERSONAL_INFO.role} — applied machine learning, security tooling, and clear full-stack software.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-xs text-[#686259]">Sections</p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-6 text-sm">
              <li>
                <a href="#about" className="text-[#4A4640] hover:text-[#1E4332] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#skills" className="text-[#4A4640] hover:text-[#1E4332] transition-colors">
                  Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="text-[#4A4640] hover:text-[#1E4332] transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#certifications" className="text-[#4A4640] hover:text-[#1E4332] transition-colors">
                  Credentials
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[#4A4640] hover:text-[#1E4332] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-xs text-[#686259]">Connect</p>
            <div className="flex flex-col gap-2 text-sm">
              <a
                href={PERSONAL_INFO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#4A4640] hover:text-[#1E4332] transition-colors w-fit"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#686259]" />
              </a>
              <a
                href={PERSONAL_INFO.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#4A4640] hover:text-[#1E4332] transition-colors w-fit"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#686259]" />
              </a>
              <a
                href={PERSONAL_INFO.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#4A4640] hover:text-[#1E4332] transition-colors w-fit"
              >
                <span>LeetCode</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#686259]" />
              </a>
              <a
                href={PERSONAL_INFO.links.email}
                className="text-[#4A4640] hover:text-[#1E4332] transition-colors w-fit"
              >
                {PERSONAL_INFO.email}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#E4DDD1] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#686259]">
          <p id="footer-copyright-text">
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </p>

          <button
            id="footer-back-to-top-btn"
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[#4A4640] hover:text-[#1E4332] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
