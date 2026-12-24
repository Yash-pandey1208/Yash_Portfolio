import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Github, ArrowUpRight } from 'lucide-react';
import { Project } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          id="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C1B19]/55 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            id="project-modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            initial={{ opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.99 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#FFFFFF] rounded-xl max-w-4xl w-full border border-[#E4DDD1] shadow-2xl max-h-[90vh] overflow-y-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Screenshot Banner */}
            <div className="relative bg-[#F7F4EE] border-b border-[#E4DDD1] p-2 sm:p-3">
              <ProjectVisual
                src={project.image}
                alt={project.imageAlt}
                title={project.title}
                aspectClassName="aspect-[16/9]"
                className="rounded-lg border border-[#E4DDD1]"
                priority
              />
              <button
                id="modal-close-btn"
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#FFFFFF]/95 hover:bg-[#FFFFFF] text-[#1C1B19] border border-[#DDD5C7] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-7">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#686259]">
                  <span className="text-[#B85A3A] font-medium">
                    {project.categoryLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.status}</span>
                </div>

                <h3
                  id="modal-project-title"
                  className="font-display text-3xl font-semibold text-[#1C1B19] tracking-[-0.02em]"
                >
                  {project.title}
                </h3>
                <p className="text-sm font-medium text-[#686259]">
                  {project.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-[#EDE7DC]">
                <div className="space-y-2">
                  <h4 className="font-mono text-xs text-[#686259]">Overview</h4>
                  <p className="text-sm text-[#4A4640] leading-relaxed">
                    {project.summary}
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-mono text-xs text-[#686259]">
                    Problem Addressed
                  </h4>
                  <p className="text-sm text-[#4A4640] leading-relaxed">
                    {project.problem}
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-5 border-t border-[#EDE7DC]">
                <h4 className="font-mono text-xs text-[#686259]">
                  Key Features &amp; Implementation
                </h4>
                <ul className="divide-y divide-[#EDE7DC]">
                  {project.implementationHighlights.map((point, idx) => (
                    <li
                      key={idx}
                      className="py-3 first:pt-1 last:pb-0 flex items-start gap-4 text-sm text-[#1C1B19] leading-relaxed"
                    >
                      <span className="font-mono text-xs text-[#B85A3A] tabular-nums mt-0.5 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 pt-5 border-t border-[#EDE7DC]">
                <h4 className="font-mono text-xs text-[#686259]">
                  Technologies Used
                </h4>
                <p className="font-mono text-xs text-[#4A4640] leading-relaxed">
                  {project.technologies.join(' · ')}
                </p>
              </div>

              <div className="pt-5 border-t border-[#EDE7DC] flex flex-wrap items-center justify-end gap-3">
                <a
                  id="modal-live-link-btn"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#1E4332] hover:bg-[#163325] text-[#FFFFFF] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  id="modal-github-link-btn"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#FFFFFF] hover:bg-[#F0EBE1] text-[#1C1B19] border border-[#D8D0C2] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  <Github className="w-4 h-4" />
                  <span>View Repository</span>
                </a>

                <button
                  id="modal-dismiss-btn"
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-md bg-transparent hover:bg-[#F0EBE1] text-[#4A4640] hover:text-[#1C1B19] text-sm font-medium border border-[#E4DDD1] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
