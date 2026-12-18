import { AnimatePresence, motion } from 'framer-motion';
import { Cpu, Film, Globe, Mic } from 'lucide-react';
import { useState } from 'react';
import { PORTFOLIO_DATA, type ToolItem } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';

type ToolFilter = 'All' | ToolItem['category'];

const categories: ToolFilter[] = [
  'All',
  'AI & Scripting',
  'Video & Motion',
  'Audio & Voice',
  'Publishing & Stock',
];

const categoryIcons: Record<ToolItem['category'], typeof Cpu> = {
  'AI & Scripting': Cpu,
  'Video & Motion': Film,
  'Audio & Voice': Mic,
  'Publishing & Stock': Globe,
};

export function ToolsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ToolFilter>('All');

  const filteredTools =
    selectedCategory === 'All'
      ? PORTFOLIO_DATA.tools
      : PORTFOLIO_DATA.tools.filter((tool) => tool.category === selectedCategory);

  return (
    <section id="tools" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Tools I Use"
          title="My Creative &"
          highlight="Automation Stack"
          description="A modern toolkit combining generative AI models, editing suites, voice tools, and contributor publishing platforms."
        />

        {/* Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition sm:text-sm ${
                  active
                    ? 'border-purple-500/60 bg-gradient-to-r from-purple-600/30 to-blue-600/30 text-white shadow-[0_0_20px_-5px_rgba(139,92,246,0.5)]'
                    : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-zinc-200'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Tools Grid */}
        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredTools.map((tool) => {
              const Icon = categoryIcons[tool.category];
              return (
                <motion.div
                  key={tool.name}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                  className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-[#0b0b12]/90 p-5 transition hover:border-purple-500/40 hover:bg-[#10101b]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-purple-500/15 to-blue-500/15 text-purple-300 transition group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-white">{tool.name}</h3>
                    </div>
                    <p className="mt-0.5 font-mono text-[11px] text-blue-300/90">
                      {tool.category}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">{tool.role}</p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
