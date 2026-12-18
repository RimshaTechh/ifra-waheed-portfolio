import { motion } from 'framer-motion';
import { Clapperboard, Sparkles, User } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeading } from '../ui/SectionHeading';

export function AboutSection() {
  const { personal } = PORTFOLIO_DATA;

  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Blending Creative Direction with"
          highlight="AI Production"
          description="An aspiring digital content producer focused on building practical, modern creative workflows across video and stock media."
        />

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait / Visual Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b12] p-3 shadow-2xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[#08080f]">
                {personal.portraitImage ? (
                  <img
                    src={personal.portraitImage}
                    alt={personal.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-between bg-gradient-to-br from-purple-600/20 via-[#0b0b14] to-blue-600/20 p-6 text-center">
                    <div className="flex w-full items-center justify-between">
                      <span className="rounded-full border border-white/10 bg-black/40 px-3 py-1 font-mono text-[11px] text-zinc-300">
                        CREATOR PROFILE
                      </span>
                      <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-2.5 py-0.5 font-mono text-[10px] text-purple-300">
                        AI &amp; Video
                      </span>
                    </div>

                    <div className="my-auto flex flex-col items-center">
                      <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full border border-purple-500/30 bg-gradient-to-br from-purple-600/25 to-blue-600/25 shadow-[0_0_40px_rgba(139,92,246,0.25)]">
                        <User className="h-10 w-10 text-purple-200" />
                      </div>
                      <p className="text-base font-semibold text-white">{personal.name}</p>
                      <p className="mt-1 font-mono text-xs text-zinc-400">{personal.brandName}</p>
                    </div>

                    <p className="font-mono text-[11px] text-zinc-400">
                      {personal.portraitPlaceholderNote}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between rounded-xl bg-white/[0.03] px-4 py-2.5 text-xs text-zinc-300">
                <span className="inline-flex items-center gap-1.5">
                  <Clapperboard className="h-3.5 w-3.5 text-purple-400" />
                  {personal.location || 'Digital Content Production'}
                </span>
                <span className="inline-flex items-center gap-1 text-blue-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Creator Focus
                </span>
              </div>
            </div>
          </motion.div>

          {/* Bio & Pillars */}
          <div className="space-y-6 lg:col-span-7">
            <GlassCard hoverEffect={false} className="space-y-4 p-6 sm:p-8">
              {personal.aboutParagraphs.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-zinc-300">
                  {paragraph}
                </p>
              ))}
            </GlassCard>

            <div className="grid gap-4 sm:grid-cols-3">
              {personal.aboutPillars.map((pillar, idx) => (
                <GlassCard key={pillar.title} delay={idx * 0.08} className="p-5">
                  <div className="mb-2 h-1.5 w-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />
                  <h3 className="text-sm font-semibold text-white">{pillar.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">{pillar.detail}</p>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
