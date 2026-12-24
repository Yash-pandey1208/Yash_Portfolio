import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO, INTEREST_PILLARS } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      aria-label="About and Engineering Focus"
      className="py-20 md:py-28 bg-[#0B0D11] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Bio */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-3">
              <p className="font-mono text-xs text-[#E5A93B] tracking-wide">
                Profile &amp; Philosophy
              </p>
              <h2
                id="about-heading"
                className="font-display text-3xl sm:text-4xl font-bold text-[#F3F5F8] tracking-[-0.02em] leading-[1.14]"
              >
                Engineering across models, data, and software
              </h2>
            </div>

            <div className="space-y-4 text-[15px] sm:text-base text-[#B4BCC8] leading-[1.72] max-w-[65ch]">
              {PERSONAL_INFO.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} id={idx === 0 ? 'about-lead-text' : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Hairline-Ruled Core Engineering Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-xs text-[#8893A5] tracking-wide mb-4">
              Core Focus Areas
            </p>
            <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
              {INTEREST_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  id={`interest-row-${pillar.id}`}
                  className="py-5 sm:py-6 flex items-start gap-5 sm:gap-6"
                >
                  <span className="font-mono text-xs text-[#E5A93B] tabular-nums pt-1 shrink-0">
                    {pillar.index}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg font-semibold text-[#F3F5F8] tracking-tight">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#9AA4B4] leading-relaxed max-w-lg">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
