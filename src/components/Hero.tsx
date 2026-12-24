import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Copy, Check } from 'lucide-react';
import { PERSONAL_INFO, HERO_VISUAL } from '../data/portfolioData';

interface HeroProps {
  onCopyText: (text: string, label: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onCopyText }) => {
  const [imageError, setImageError] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    onCopyText(PERSONAL_INFO.email, 'Email address copied to clipboard');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative pt-24 pb-16 md:pt-32 md:pb-24 bg-[#0B0D11] hero-grid-surface border-b border-white/[0.08] overflow-hidden"
    >
      {/* Subtle directional ambient light near top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 w-[680px] h-[420px] bg-[radial-gradient(ellipse_at_center,rgba(229,169,59,0.08),transparent_65%)]"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Focused Identity & Positioning */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between gap-8 lg:py-3"
          >
            <div className="space-y-6">
              <p
                id="hero-kicker"
                className="font-mono text-xs sm:text-[13px] text-[#E5A93B] tracking-wide"
              >
                {PERSONAL_INFO.role}
                <span className="text-[#8893A5] mx-2" aria-hidden="true">·</span>
                <span className="text-[#B4BCC8]">{PERSONAL_INFO.location}</span>
              </p>

              <div className="space-y-5">
                <h1
                  id="hero-full-name"
                  className="font-display font-bold tracking-[-0.03em] text-[#F3F5F8] leading-[1.03]"
                  style={{ fontSize: 'clamp(2.75rem, 6vw, 4.75rem)' }}
                >
                  {PERSONAL_INFO.name}
                </h1>

                <p
                  id="hero-headline"
                  className="font-display text-xl sm:text-2xl lg:text-[26px] font-medium text-[#E2E6ED] leading-[1.3] max-w-2xl"
                >
                  {PERSONAL_INFO.headline}
                </p>

                <p
                  id="hero-sub-headline"
                  className="text-base text-[#9AA4B4] leading-relaxed max-w-xl"
                >
                  {PERSONAL_INFO.subHeadline}
                </p>
              </div>

              <div
                id="hero-cta-group"
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <a
                  id="hero-btn-explore-projects"
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#E5A93B] hover:bg-[#F0BA52] text-[#0B0D11] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>View Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  id="hero-btn-contact-me"
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-transparent hover:bg-white/[0.05] text-[#F3F5F8] text-sm font-semibold border border-white/[0.14] hover:border-white/[0.28] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Connect</span>
                </a>
              </div>
            </div>

            {/* Quiet unboxed profile links */}
            <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <a
                id="hero-link-github"
                href={PERSONAL_INFO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#B4BCC8] hover:text-[#F3F5F8] transition-colors whitespace-nowrap shrink-0"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#8893A5]" />
              </a>
              <span className="text-white/20" aria-hidden="true">·</span>
              <a
                id="hero-link-linkedin"
                href={PERSONAL_INFO.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#B4BCC8] hover:text-[#F3F5F8] transition-colors whitespace-nowrap shrink-0"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#8893A5]" />
              </a>
              <span className="text-white/20" aria-hidden="true">·</span>
              <a
                id="hero-link-leetcode"
                href={PERSONAL_INFO.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#B4BCC8] hover:text-[#F3F5F8] transition-colors whitespace-nowrap shrink-0"
              >
                <span>LeetCode</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#8893A5]" />
              </a>
              <span className="text-white/20" aria-hidden="true">·</span>
              <button
                id="hero-copy-email-btn"
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 text-[#B4BCC8] hover:text-[#E5A93B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-[#E5A93B]" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#8893A5]" />
                )}
                <span className="font-mono text-xs">{PERSONAL_INFO.email}</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Clean Editorial Artwork (no Engineering caption clutter) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative w-full h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[380px] rounded-xl overflow-hidden border border-white/[0.1] bg-[#141821]">
              {imageError ? (
                <div className="absolute inset-0 bg-gradient-to-br from-[#1A202B] via-[#12151C] to-[#0B0D11]" />
              ) : (
                <img
                  src={HERO_VISUAL.src}
                  alt={HERO_VISUAL.alt}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0D11]/45 via-transparent to-transparent"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
