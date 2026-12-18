import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FolderKanban } from 'lucide-react';
import { useState } from 'react';
import {
  PORTFOLIO_DATA,
  type ProjectCategory,
  type ProjectItem,
} from '../../data/portfolioData';
import { ProjectModal } from '../ui/ProjectModal';
import { ProjectThumbnail } from '../ui/ProjectThumbnail';
import { SectionHeading } from '../ui/SectionHeading';

const projectFilters: ProjectCategory[] = [
  'All',
  'YouTube Automation',
  'TikTok & Facebook',
  'Stock Media',
  'AI Visuals',
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    activeFilter === 'All'
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute top-1/3 right-1/4 h-96 w-96 rounded-full bg-purple-600/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Creative Showcases &"
          highlight="Production Blueprints"
          description="Explore creative production concepts and workflows—click any card to inspect the process, deliverables, and tools."
        />

        {/* Category Filter */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {projectFilters.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition sm:text-sm ${
                  active
                    ? 'border-blue-500/60 bg-gradient-to-r from-purple-600/35 to-blue-600/35 text-white shadow-[0_0_24px_-6px_rgba(59,130,246,0.5)]'
                    : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-zinc-200'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Inspect project: ${project.title}`}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b12]/90 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/45 hover:shadow-[0_0_40px_-12px_rgba(139,92,246,0.4)] focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <ProjectThumbnail project={project} className="h-56 w-full sm:h-60" />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-xl font-bold text-white transition group-hover:text-purple-200">
                        {project.title}
                      </h3>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-400 transition group-hover:border-purple-400/50 group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tools.slice(0, 3).map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-zinc-300"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-purple-300">
                      <FolderKanban className="h-3.5 w-3.5" />
                      View Blueprint
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
