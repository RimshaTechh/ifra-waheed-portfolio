import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Layers, Wrench, X } from 'lucide-react';
import { useEffect } from 'react';
import type { ProjectItem } from '../../data/portfolioData';
import { ProjectThumbnail } from './ProjectThumbnail';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0b0b12] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 text-zinc-300 transition hover:border-purple-400/50 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <ProjectThumbnail project={project} inModal className="h-56 w-full sm:h-64" />

            <div className="space-y-6 p-6 sm:p-8">
              <div>
                <span className="inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-300">
                  {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-3 text-2xl font-bold text-white sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-3 leading-relaxed text-zinc-300">{project.description}</p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
                    <Layers className="h-4 w-4 text-purple-400" />
                    Production Workflow
                  </div>
                  <ul className="space-y-2.5 text-sm text-zinc-300">
                    {project.workflow.map((step) => (
                      <li key={step} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
                    <CheckCircle2 className="h-4 w-4 text-blue-400" />
                    Deliverables
                  </div>
                  <ul className="space-y-2.5 text-sm text-zinc-300">
                    {project.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                  <Wrench className="h-3.5 w-3.5 text-purple-400" />
                  Tools & Platforms
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <p className="text-xs text-zinc-500">
                  Creative workflow showcase
                </p>
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
                >
                  Discuss a Similar Project
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
