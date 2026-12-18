import { motion } from 'framer-motion';
import {
  ArrowRight,
  Clapperboard,
  Layers,
  Play,
  Sparkles,
  Video,
  Wand2,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

const pipelineNodes = [
  {
    icon: Wand2,
    title: 'AI-Powered Content Creation',
    detail: 'Concept, visual direction & script synthesis',
    accent: 'text-purple-400',
  },
  {
    icon: Play,
    title: 'YouTube Automation',
    detail: 'Faceless long-form & modular edit pipelines',
    accent: 'text-blue-400',
  },
  {
    icon: Video,
    title: 'TikTok & Facebook Video',
    detail: '9:16 hooks, kinetic captions & vertical pacing',
    accent: 'text-violet-400',
  },
  {
    icon: Layers,
    title: 'Adobe Stock & Shutterstock',
    detail: 'Commercial visuals, loops & keyword curation',
    accent: 'text-indigo-400',
  },
];

export function HeroSection() {
  const { personal } = PORTFOLIO_DATA;

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 lg:pt-32"
    >
      {/* Background ambient glows */}
      <div className="bg-studio-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-32 left-1/4 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-purple-600/20 blur-[130px]" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-blue-600/15 blur-[130px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-medium text-purple-200 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-purple-400" />
            </span>
            {personal.availabilityLabel}
          </div>

          <p className="mb-3 font-mono text-sm text-zinc-400">
            Hi, I&apos;m <span className="font-semibold text-white">{personal.name}</span>
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            {personal.headlinePrefix}{' '}
            <span className="text-gradient-accent">{personal.headlineHighlight}</span>
          </h1>

          {/* Identity Strip */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {personal.identityBadges.map((badge, index) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 sm:text-sm"
              >
                <Sparkles
                  className={`h-3.5 w-3.5 ${
                    index % 2 === 0 ? 'text-purple-400' : 'text-blue-400'
                  }`}
                />
                {badge}
              </span>
            ))}
          </div>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {personal.heroBio}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_-5px_rgba(139,92,246,0.5)] transition hover:brightness-110"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-zinc-200 backdrop-blur-sm transition hover:border-purple-400/50 hover:bg-white/[0.07] hover:text-white"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        {/* Right Studio Pipeline Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div className="relative rounded-3xl border border-white/10 bg-[#0b0b12]/90 p-6 shadow-2xl backdrop-blur-xl sm:p-7">
            <div className="pointer-events-none absolute -inset-px -z-10 rounded-3xl bg-gradient-to-br from-purple-500/25 via-transparent to-blue-500/25 opacity-60 blur-sm" />

            <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 text-purple-300">
                  <Clapperboard className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Creative Focus</p>
                  <p className="font-mono text-[11px] text-zinc-400">{personal.handle}</p>
                </div>
              </div>
              <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 font-mono text-[11px] text-blue-300">
                Active Tracks
              </span>
            </div>

            <div className="space-y-3">
              {pipelineNodes.map((node, idx) => {
                const Icon = node.icon;
                return (
                  <motion.div
                    key={node.title}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.25 + idx * 0.08 }}
                    className="group flex items-start gap-3.5 rounded-2xl border border-white/5 bg-white/[0.03] p-3.5 transition hover:border-purple-500/35 hover:bg-white/[0.06]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black/50">
                      <Icon className={`h-4 w-4 ${node.accent}`} />
                    </div>
                    <div>
                      <h2 className="text-sm font-semibold text-white">{node.title}</h2>
                      <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                        {node.detail}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-xs text-zinc-400">
              <span>{personal.brandName}</span>
              <a href="#about" className="font-medium text-purple-300 hover:text-purple-200">
                About &rarr;
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
