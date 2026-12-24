import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Github } from 'lucide-react';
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

  return (
    <section
      id="projects"
      aria-label="Projects"
      className="py-20 md:py-28 bg-[#0F1218] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header & Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 md:mb-14">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs text-[#E5A93B] tracking-wide">
              Current Work
            </p>
            <h2
              id="projects-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#F3F5F8] tracking-[-0.02em] leading-[1.12]"
            >
              Projects
            </h2>
            <p className="text-base text-[#9AA4B4] leading-relaxed">
              Deployed applications across data analytics, cybersecurity explainability, and AI-assisted portfolio generation.
            </p>
          </div>

          <div
            id="projects-filter-bar"
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#141821] border border-white/[0.08] rounded-lg self-start lg:self-auto"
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
                  className={`relative px-3.5 py-2 rounded-md text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'text-[#0B0D11]'
                      : 'text-[#9AA4B4] hover:text-[#F3F5F8]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 rounded-md bg-[#E5A93B]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                  <span
                    className={`relative z-10 font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-[#0B0D11]/75' : 'text-[#8893A5]'
                    }`}
                  >
                    {counts[cat]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced 3-Project Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            id="projects-grid"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={`grid grid-cols-1 ${
              filteredProjects.length === 1
                ? 'max-w-2xl'
                : filteredProjects.length === 2
                  ? 'md:grid-cols-2'
                  : 'md:grid-cols-2 lg:grid-cols-3'
            } gap-7 items-stretch`}
          >
            {filteredProjects.map((project, idx) => (
              <article
                key={project.id}
                id={`project-card-${project.id}`}
                className="group flex flex-col rounded-xl overflow-hidden bg-[#141821] border border-white/[0.08] hover:border-white/[0.18] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`View technical details for ${project.title}`}
                  className="text-left block w-full focus:outline-none cursor-pointer"
                >
                  <ProjectVisual
                    src={project.image}
                    alt={project.imageAlt}
                    title={project.title}
                    aspectClassName="aspect-[4/3]"
                    priority={idx === 0}
                  />
                </button>

                <div className="p-6 flex flex-col flex-1 justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#8893A5]">
                      <span className="text-[#E5A93B] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#B4BCC8]">{project.categoryLabel}</span>
                    </div>

                    <div className="space-y-1.5">
                      <h3
                        id={`project-title-${project.id}`}
                        className="font-display text-2xl font-bold text-[#F3F5F8] tracking-tight leading-snug"
                      >
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="text-left hover:text-[#E5A93B] transition-colors cursor-pointer"
                        >
                          {project.title}
                        </button>
                      </h3>
                      <p className="text-xs font-medium text-[#8893A5]">
                        {project.subtitle}
                      </p>
                    </div>

                    <p
                      id={`project-desc-${project.id}`}
                      className="text-sm text-[#B4BCC8] leading-relaxed"
                    >
                      {project.summary}
                    </p>

                    <p className="font-mono text-[11.5px] text-[#8893A5] leading-relaxed">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  {/* Primary Live Demo & View Repository Actions + subtle Details trigger */}
                  <div className="pt-4 border-t border-white/[0.08] space-y-3">
                    <div className="grid grid-cols-2 gap-2.5">
                      <a
                        id={`project-live-btn-${project.id}`}
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md bg-[#E5A93B] hover:bg-[#F0BA52] text-[#0B0D11] text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </a>

                      <a
                        id={`project-github-btn-${project.id}`}
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md bg-transparent hover:bg-white/[0.06] text-[#F3F5F8] border border-white/[0.14] hover:border-white/[0.28] text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <Github className="w-3.5 h-3.5 shrink-0" />
                        <span>View Repository</span>
                      </a>
                    </div>

                    <button
                      id={`project-details-btn-${project.id}`}
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="w-full py-1.5 text-center text-xs font-medium text-[#8893A5] hover:text-[#E5A93B] transition-colors cursor-pointer"
                    >
                      View technical details
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
