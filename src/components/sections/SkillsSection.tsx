import { Clapperboard, Database, Share2, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeading } from '../ui/SectionHeading';

const skillIcons = {
  sparkles: Sparkles,
  clapperboard: Clapperboard,
  share2: Share2,
  database: Database,
};

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute top-1/2 left-0 h-80 w-80 -translate-y-1/2 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="My Skills"
          title="Core Creative &"
          highlight="Production Capabilities"
          description="Practical disciplines spanning AI-assisted generation, timeline assembly, short-form pacing, and stock contributor curation."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {PORTFOLIO_DATA.skillGroups.map((group, idx) => {
            const Icon = skillIcons[group.iconName];
            return (
              <GlassCard key={group.id} delay={idx * 0.08} className="p-6 sm:p-7">
                <div className="mb-6 flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-purple-500/30 bg-gradient-to-br from-purple-600/20 to-blue-600/20">
                    <Icon className="h-5 w-5 text-purple-300" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{group.title}</h3>
                    <p className="mt-1 text-sm text-zinc-400">{group.subtitle}</p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5 transition hover:border-blue-500/35 hover:bg-white/[0.05]"
                    >
                      <p className="text-sm font-semibold text-zinc-100">{skill.name}</p>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                        {skill.focus}
                      </p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
