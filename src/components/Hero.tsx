import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Copy, Check } from 'lucide-react';
import {
  PERSONAL_INFO,
  HERO_VISUAL,
  ENGINEERING_NOTE,
} from '../data/portfolioData';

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
      className="pt-24 pb-16 md:pt-32 md:pb-24 bg-[#F7F4EE] border-b border-[#E4DDD1]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left Column: Editorial Identity, Value Prop, CTAs, Links */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between gap-10 lg:py-4"
          >
            <div className="space-y-7">
              <p
                id="hero-kicker"
                className="font-mono text-xs sm:text-[13px] tracking-wide text-[#686259]"
              >
                <span className="text-[#B85A3A] font-medium">
                  {PERSONAL_INFO.role}
                </span>
                <span className="mx-2 text-[#CFC5B4]" aria-hidden="true">
                  ·
                </span>
                <span>{PERSONAL_INFO.location}</span>
              </p>

              <div className="space-y-6">
                <h1
                  id="hero-full-name"
                  className="font-display font-semibold tracking-[-0.03em] text-[#1C1B19] leading-[1.02]"
                  style={{ fontSize: 'clamp(3rem, 6vw, 5rem)' }}
                >
                  {PERSONAL_INFO.name}
                </h1>

                <p
                  id="hero-headline"
                  className="text-lg sm:text-[21px] text-[#4A4640] leading-[1.58] max-w-[46ch]"
                >
                  {PERSONAL_INFO.headline}
                </p>
              </div>

              <div
                id="hero-cta-group"
                className="flex flex-wrap items-center gap-3.5 pt-1"
              >
                <a
                  id="hero-btn-explore-projects"
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#1E4332] hover:bg-[#163325] text-[#FFFFFF] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  <span>View Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  id="hero-btn-contact-me"
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#FFFFFF] hover:bg-[#F0EBE1] text-[#1C1B19] text-sm font-medium border border-[#D8D0C2] hover:border-[#B9B0A0] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Get in Touch</span>
                </a>
              </div>
            </div>

            {/* Social links & one-click copy-email */}
            <div className="pt-6 border-t border-[#E4DDD1] flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm">
              <a
                id="hero-link-github"
                href={PERSONAL_INFO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#4A4640] hover:text-[#1E4332] transition-colors whitespace-nowrap shrink-0 font-medium"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#686259]" />
              </a>
              <span className="text-[#CFC5B4]" aria-hidden="true">
                ·
              </span>
              <a
                id="hero-link-linkedin"
                href={PERSONAL_INFO.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#4A4640] hover:text-[#1E4332] transition-colors whitespace-nowrap shrink-0 font-medium"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#686259]" />
              </a>
              <span className="text-[#CFC5B4]" aria-hidden="true">
                ·
              </span>
              <a
                id="hero-link-leetcode"
                href={PERSONAL_INFO.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#4A4640] hover:text-[#1E4332] transition-colors whitespace-nowrap shrink-0 font-medium"
              >
                <span>LeetCode</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#686259]" />
              </a>
              <span className="text-[#CFC5B4]" aria-hidden="true">
                ·
              </span>
              <button
                id="hero-copy-email-btn"
                type="button"
                onClick={handleCopyEmail}
                aria-label={`Copy email address ${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-1.5 text-[#4A4640] hover:text-[#1E4332] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-[#1E4332]" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#B85A3A]" />
                )}
                <span className="font-mono text-xs">
                  {copied ? 'Email copied' : PERSONAL_INFO.email}
                </span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Sunlit Editorial Workspace Photo + Personal Engineering Note Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col gap-5"
          >
            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#FFFFFF] border border-[#E4DDD1] p-2">
              <div className="relative w-full h-full rounded-[7px] overflow-hidden bg-[#EFEAE0]">
                {imageError ? (
                  <div
                    className="absolute inset-0 flex items-center justify-center bg-[#EFEAE0] text-[#686259] text-sm font-display italic"
                    role="img"
                    aria-label={HERO_VISUAL.alt}
                  >
                    Sunlit workspace plate
                  </div>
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
              </div>
            </div>

            <figure
              id="hero-engineering-note"
              className="rounded-xl bg-[#FFFFFF] border border-[#E4DDD1] p-5 sm:p-6 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-4 font-mono text-xs text-[#686259]">
                <span className="text-[#B85A3A] font-medium">
                  {ENGINEERING_NOTE.label}
                </span>
                <span className="tabular-nums">00</span>
              </div>
              <blockquote className="font-display italic text-[17px] sm:text-lg text-[#1C1B19] leading-[1.52] max-w-[56ch]">
                &ldquo;{ENGINEERING_NOTE.quote}&rdquo;
              </blockquote>
              <figcaption className="font-mono text-[11.5px] text-[#686259] pt-1">
                {ENGINEERING_NOTE.attribution}
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
