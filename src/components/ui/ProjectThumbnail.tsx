import { Film, Image as ImageIcon, Layers, Play, Sparkles } from 'lucide-react';
import type { ProjectItem } from '../../data/portfolioData';

interface ProjectThumbnailProps {
  project: ProjectItem;
  className?: string;
  inModal?: boolean;
}

const categoryIconMap = {
  'YouTube Automation': Play,
  'TikTok & Facebook': Film,
  'Stock Media': Layers,
  'AI Visuals': Sparkles,
};

export function ProjectThumbnail({
  project,
  className = '',
  inModal = false,
}: ProjectThumbnailProps) {
  const Icon = categoryIconMap[project.category];

  if (project.image) {
    return (
      <div className={`relative overflow-hidden bg-zinc-950 ${className}`}>
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-[#08080f] p-5 ${className}`}
    >
      {/* Ambient gradient layer */}
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accentGradient} opacity-80 transition-opacity duration-500 group-hover:opacity-100`}
      />
      {/* Subtle studio grid */}
      <div className="bg-studio-grid pointer-events-none absolute inset-0 opacity-50" />

      {/* Top row */}
      <div className={`relative z-10 flex items-center justify-between gap-2 ${inModal ? 'pr-12' : ''}`}>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-[11px] font-medium text-zinc-200 backdrop-blur-sm">
          <Icon className="h-3 w-3 text-purple-400" />
          {project.category}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-blue-400/25 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[10px] text-blue-200">
          <ImageIcon className="h-3 w-3" />
          Concept
        </span>
      </div>

      {/* Center studio visual bars */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center py-4 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-black/50 shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
          <Icon className="h-5 w-5 text-purple-300" />
        </div>
        <p className="max-w-[230px] font-mono text-[11px] leading-snug text-zinc-300/90">
          {project.placeholderLabel}
        </p>
      </div>

      {/* Bottom timeline bar decoration */}
      <div className="relative z-10 flex items-center gap-2">
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />
        </div>
        <span className="font-mono text-[10px] text-zinc-400">PREVIEW</span>
      </div>
    </div>
  );
}
