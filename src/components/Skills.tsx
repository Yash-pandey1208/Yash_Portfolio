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
      aria-label="Technical Skills"
      className="py-20 md:py-28 bg-[#0B0D11] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header + Segmented Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs text-[#E5A93B] tracking-wide">
              Technical Capabilities
            </p>
            <h2
              id="skills-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-[#F3F5F8] tracking-[-0.02em] leading-[1.14]"
            >
              Skills &amp; Toolset
            </h2>
            <p className="text-base text-[#9AA4B4] leading-relaxed">
              Languages, frameworks, data stores, and engineering concepts applied across machine learning and software projects.
            </p>
          </div>

          <div
            id="skills-filter-tabs"
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#141821] border border-white/[0.08] rounded-lg self-start md:self-auto"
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
                  className={`relative px-3.5 py-2 rounded-md text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#0B0D11]'
                      : 'text-[#9AA4B4] hover:text-[#F3F5F8]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 rounded-md bg-[#E5A93B]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline-Ruled Editorial Index */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-b border-white/[0.08] divide-y divide-white/[0.08]"
          >
            {filteredCategories.map((category) => (
              <div
                key={category.category}
                id={`skill-category-row-${category.category}`}
                className="py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
              >
                {/* Left: Domain Index, Title & Description */}
                <div className="lg:col-span-5 space-y-2.5">
                  <div className="flex items-center gap-3 font-mono text-xs text-[#8893A5]">
                    <span className="text-[#E5A93B] tabular-nums">{category.index}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {category.skills.length} competencies
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F3F5F8] tracking-tight">
                    {category.title}
                  </h3>
                  <p className="text-sm text-[#9AA4B4] leading-relaxed max-w-md">
                    {category.description}
                  </p>
                </div>

                {/* Right: Clean Unboxed Technical Competency Grid */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-baseline justify-between gap-4 pb-3 border-b border-white/[0.06]"
                    >
                      <span className="text-sm sm:text-[15px] font-medium text-[#F3F5F8]">
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs text-[#8893A5] text-right shrink-0">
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
