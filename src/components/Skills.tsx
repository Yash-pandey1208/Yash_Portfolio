import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

type SkillFilter = 'all' | 'core_ml' | 'web_db' | 'concepts';

const SKILL_TABS: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'core_ml', label: 'Core & ML' },
  { id: 'web_db', label: 'Web & Database' },
  { id: 'concepts', label: 'Foundations' },
];

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SkillFilter>('all');

  const filteredCategories =
    activeTab === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.category === activeTab);

  return (
    <section
      id="skills"
      aria-label="Skills and Toolset"
      className="py-20 md:py-28 bg-[#F7F4EE] border-b border-[#E4DDD1]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header + Interactive Pill Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-7 mb-12">
          <div className="max-w-xl space-y-3">
            <p className="font-mono text-xs tracking-wide text-[#B85A3A]">
              02 · Technical Capabilities
            </p>
            <h2
              id="skills-heading"
              className="font-display text-3xl sm:text-[40px] font-semibold text-[#1C1B19] tracking-[-0.025em] leading-[1.12]"
            >
              Skills &amp; Toolset
            </h2>
            <p className="text-[15.5px] text-[#4A4640] leading-relaxed max-w-[54ch]">
              Languages, frameworks, data stores, and fundamentals used across shipped ML and full-stack software.
            </p>
          </div>

          <div
            id="skills-filter-tabs"
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FFFFFF] border border-[#E4DDD1] rounded-full self-start md:self-auto"
          >
            {SKILL_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`skills-filter-${tab.id}`}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#FFFFFF]'
                      : 'text-[#4A4640] hover:text-[#1C1B19]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 rounded-full bg-[#1E4332]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline-Ruled Editorial Skill Groups */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-b border-[#DDD5C7] divide-y divide-[#DDD5C7]"
          >
            {filteredCategories.map((category) => (
              <div
                key={category.category}
                id={`skill-category-row-${category.category}`}
                className="py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start"
              >
                {/* Left: Domain Index, Title & Concise Summary */}
                <div className="lg:col-span-5 space-y-2.5">
                  <div className="flex items-center gap-2.5 font-mono text-xs text-[#686259]">
                    <span className="text-[#B85A3A] tabular-nums">
                      {category.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {category.skills.length} tools
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-medium text-[#1C1B19] tracking-[-0.015em]">
                    {category.title}
                  </h3>
                  <p className="text-[14.5px] text-[#4A4640] leading-relaxed max-w-[44ch]">
                    {category.description}
                  </p>
                </div>

                {/* Right: Clean Elevated White Rows / Hairline Grid */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#E4DDD1]"
                    >
                      <span className="text-[15px] font-medium text-[#1C1B19]">
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs text-[#686259] text-right shrink-0">
                        {skill.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
