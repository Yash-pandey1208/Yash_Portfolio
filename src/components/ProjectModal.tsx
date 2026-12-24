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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#050608]/80 backdrop-blur-sm"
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
            className="bg-[#12161E] rounded-xl max-w-3xl w-full border border-white/[0.12] shadow-2xl max-h-[90vh] overflow-y-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Visual Banner */}
            <div className="relative">
              <ProjectVisual
                src={project.image}
                alt={project.imageAlt}
                title={project.title}
                aspectClassName="aspect-[16/7]"
                priority
              />
              <button
                id="modal-close-btn"
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-4 right-4 w-10 h-10 rounded-md bg-[#0B0D11]/80 hover:bg-[#0B0D11] text-[#F3F5F8] border border-white/[0.14] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-7">
              {/* Header Metadata & Title */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#8893A5]">
                  <span className="text-[#E5A93B]">{project.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.status}</span>
                </div>

                <h3
                  id="modal-project-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#F3F5F8] tracking-tight"
                >
                  {project.title}
                </h3>
                <p className="text-sm font-medium text-[#8893A5]">
                  {project.subtitle}
                </p>
              </div>

              {/* Overview & Problem */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-white/[0.08]">
                <div className="space-y-2">
                  <h4 className="font-mono text-xs text-[#8893A5]">Overview</h4>
                  <p className="text-sm text-[#B4BCC8] leading-relaxed">
                    {project.summary}
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-mono text-xs text-[#8893A5]">Problem Addressed</h4>
                  <p className="text-sm text-[#B4BCC8] leading-relaxed">
                    {project.problem}
                  </p>
                </div>
              </div>

              {/* Architecture & Implementation Highlights */}
              <div className="space-y-3 pt-5 border-t border-white/[0.08]">
                <h4 className="font-mono text-xs text-[#8893A5]">
                  Key Features &amp; Implementation
                </h4>
                <ul className="divide-y divide-white/[0.06]">
                  {project.implementationHighlights.map((point, idx) => (
                    <li
                      key={idx}
                      className="py-3 first:pt-1 last:pb-0 flex items-start gap-4 text-sm text-[#D2D7E0] leading-relaxed"
                    >
                      <span className="font-mono text-xs text-[#E5A93B] tabular-nums mt-0.5 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="space-y-2 pt-5 border-t border-white/[0.08]">
                <h4 className="font-mono text-xs text-[#8893A5]">
                  Technologies Used
                </h4>
                <p className="text-sm text-[#E2E6ED] leading-relaxed">
                  {project.technologies.join(' · ')}
                </p>
              </div>

              {/* Actions */}
              <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-end gap-3">
                <a
                  id="modal-live-link-btn"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#E5A93B] hover:bg-[#F0BA52] text-[#0B0D11] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  id="modal-github-link-btn"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-transparent hover:bg-white/[0.06] text-[#F3F5F8] border border-white/[0.14] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <Github className="w-4 h-4" />
                  <span>View Repository</span>
                </a>

                <button
                  id="modal-dismiss-btn"
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-md bg-transparent hover:bg-white/[0.06] text-[#B4BCC8] hover:text-[#F3F5F8] text-sm font-medium border border-white/[0.12] transition-colors cursor-pointer"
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
