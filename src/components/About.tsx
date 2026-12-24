import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO, INTEREST_PILLARS } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      aria-label="Profile and Philosophy"
      className="py-20 md:py-28 bg-[#F0EBE1]/60 border-b border-[#E4DDD1]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Bio Prose */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-3">
              <p className="font-mono text-xs tracking-wide text-[#B85A3A]">
                01 · Profile &amp; Philosophy
              </p>
              <h2
                id="about-heading"
                className="font-display text-3xl sm:text-[40px] font-semibold text-[#1C1B19] tracking-[-0.025em] leading-[1.12]"
              >
                Engineering across models, data, and software
              </h2>
            </div>

            <div className="space-y-4 text-[15.5px] sm:text-base text-[#4A4640] leading-[1.72] max-w-[58ch]">
              {PERSONAL_INFO.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} id={idx === 0 ? 'about-lead-text' : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Hairline-Divided Core Focus Areas */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-xs text-[#686259] tracking-wide mb-4">
              Core Focus Areas
            </p>
            <div className="divide-y divide-[#DDD5C7] border-t border-b border-[#DDD5C7]">
              {INTEREST_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  id={`interest-row-${pillar.id}`}
                  className="py-5 sm:py-6 flex items-start gap-5 sm:gap-6"
                >
                  <span className="font-mono text-xs text-[#B85A3A] tabular-nums pt-1.5 shrink-0">
                    {pillar.index}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl font-medium text-[#1C1B19] tracking-[-0.015em]">
                      {pillar.title}
                    </h3>
                    <p className="text-[15px] text-[#4A4640] leading-relaxed max-w-[52ch]">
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
