import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Github, ChevronDown } from 'lucide-react';
import { PROJECTS, Project, ProjectCategory } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

type FilterOption = 'All' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Full-Stack',
  'Cybersecurity',
  'AI/ML',
];

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const counts = useMemo(() => {
    const map: Record<FilterOption, number> = {
      All: PROJECTS.length,
      'Full-Stack': 0,
      Cybersecurity: 0,
      'AI/ML': 0,
    };
    for (const p of PROJECTS) {
      map[p.category] += 1;
      if (p.secondaryCategories) {
        for (const sec of p.secondaryCategories) {
          if (sec !== p.category) {
            map[sec] += 1;
          }
        }
      }
    }
    return map;
  }, []);

  const filteredProjects = useMemo(() => {
    if (filter === 'All') return PROJECTS;
    return PROJECTS.filter(
      (p) =>
        p.category === filter ||
        (p.secondaryCategories && p.secondaryCategories.includes(filter))
    );
  }, [filter]);

  const toggleDetails = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="projects"
      aria-label="Featured Projects"
      className="py-20 md:py-28 bg-[#F0EBE1]/60 border-b border-[#E4DDD1]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header & Interactive Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 md:mb-16">
          <div className="max-w-xl space-y-3">
            <p className="font-mono text-xs tracking-wide text-[#B85A3A]">
              03 · Selected Work
            </p>
            <h2
              id="projects-heading"
              className="font-display text-3xl sm:text-[42px] font-semibold text-[#1C1B19] tracking-[-0.025em] leading-[1.1]"
            >
              Featured Projects
            </h2>
            <p className="text-[15.5px] text-[#4A4640] leading-relaxed max-w-[54ch]">
              Deployed case studies across sales analytics, network threat explainability, and AI-assisted portfolio tooling.
            </p>
          </div>

          <div
            id="projects-filter-bar"
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FFFFFF] border border-[#E4DDD1] rounded-full self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((cat) => {
              const isActive = filter === cat;
              return (
                <button
                  key={cat}
                  id={`projects-filter-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'text-[#FFFFFF]'
                      : 'text-[#4A4640] hover:text-[#1C1B19]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 rounded-full bg-[#1E4332]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                  <span
                    className={`relative z-10 font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-[#FFFFFF]/80' : 'text-[#686259]'
                    }`}
                  >
                    {counts[cat]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Alternating 2-Column Editorial Case-Study Rows */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            id="projects-grid"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="divide-y divide-[#DDD5C7] border-t border-b border-[#DDD5C7]"
          >
            {filteredProjects.map((project, idx) => {
              const isReversed = idx % 2 === 1;
              const isExpanded = expandedId === project.id;

              return (
                <article
                  key={project.id}
                  id={`project-card-${project.id}`}
                  className="py-12 md:py-16 first:pt-12 last:pb-12"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    {/* Media Plate */}
                    <div
                      className={`lg:col-span-7 ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        aria-label={`Open full preview of ${project.title}`}
                        className="group block w-full text-left rounded-xl bg-[#FFFFFF] border border-[#E4DDD1] hover:border-[#CFC5B4] p-2 sm:p-2.5 transition-colors cursor-pointer"
                      >
                        <ProjectVisual
                          src={project.image}
                          alt={project.imageAlt}
                          title={project.title}
                          aspectClassName="aspect-[16/10]"
                          className="rounded-lg border border-[#EAE4D9]"
                          priority={idx === 0}
                        />
                      </button>
                    </div>

                    {/* Editorial Copy Column */}
                    <div
                      className={`lg:col-span-5 space-y-6 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#686259]">
                          <span className="text-[#B85A3A] font-medium tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.categoryLabel}</span>
                        </div>

                        <div className="space-y-1.5">
                          <h3
                            id={`project-title-${project.id}`}
                            className="font-display text-3xl sm:text-[34px] font-semibold text-[#1C1B19] tracking-[-0.02em] leading-[1.12]"
                          >
                            {project.title}
                          </h3>
                          <p className="text-sm font-medium text-[#686259]">
                            {project.subtitle}
                          </p>
                        </div>
                      </div>

                      <p
                        id={`project-desc-${project.id}`}
                        className="text-[15.5px] text-[#4A4640] leading-[1.68] max-w-[52ch]"
                      >
                        {project.summary}
                      </p>

                      {/* Inline unboxed tech stack metadata */}
                      <p className="font-mono text-[12px] text-[#686259] leading-[1.7] max-w-[50ch]">
                        {project.technologies.join(' · ')}
                      </p>

                      {/* Live Demo & View Repository Actions */}
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <a
                          id={`project-live-btn-${project.id}`}
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-md bg-[#1E4332] hover:bg-[#163325] text-[#FFFFFF] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="w-4 h-4 shrink-0" />
                        </a>

                        <a
                          id={`project-github-btn-${project.id}`}
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-md bg-[#FFFFFF] hover:bg-[#EAE4D8] text-[#1C1B19] border border-[#D8D0C2] hover:border-[#B9B0A0] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                        >
                          <Github className="w-4 h-4 shrink-0" />
                          <span>View Repository</span>
                        </a>
                      </div>

                      {/* Expandable Technical Details Toggle */}
                      <div className="pt-4 border-t border-[#E4DDD1]">
                        <button
                          id={`project-details-btn-${project.id}`}
                          type="button"
                          onClick={() => toggleDetails(project.id)}
                          aria-expanded={isExpanded}
                          aria-controls={`project-tech-panel-${project.id}`}
                          className="inline-flex items-center gap-2 text-sm font-medium text-[#1E4332] hover:text-[#163325] transition-colors cursor-pointer"
                        >
                          <span>
                            {isExpanded ? 'Hide Technical Details' : 'Technical Details'}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              id={`project-tech-panel-${project.id}`}
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                              className="mt-4 rounded-lg bg-[#FFFFFF] border border-[#E4DDD1] p-5 space-y-4"
                            >
                              <div className="space-y-1.5">
                                <p className="font-mono text-[11px] text-[#B85A3A] tracking-wide">
                                  Problem Addressed
                                </p>
                                <p className="text-sm text-[#4A4640] leading-relaxed max-w-[54ch]">
                                  {project.problem}
                                </p>
                              </div>

                              <div className="space-y-2 pt-3 border-t border-[#EDE7DC]">
                                <p className="font-mono text-[11px] text-[#686259] tracking-wide">
                                  Architecture Notes
                                </p>
                                <ul className="space-y-2.5">
                                  {project.implementationHighlights.map((note, noteIdx) => (
                                    <li
                                      key={noteIdx}
                                      className="flex items-start gap-3 text-sm text-[#4A4640] leading-relaxed"
                                    >
                                      <span className="font-mono text-[11px] text-[#B85A3A] tabular-nums pt-0.5 shrink-0">
                                        {String(noteIdx + 1).padStart(2, '0')}
                                      </span>
                                      <span>{note}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="pt-2 flex justify-end">
                                <button
                                  type="button"
                                  onClick={() => onSelectProject(project)}
                                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1E4332] hover:underline cursor-pointer"
                                >
                                  <span>Open full case study</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
