import { motion } from 'framer-motion';
import { CheckCircle2, Compass } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';

export function JourneySection() {
  return (
    <section id="journey" className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="My Creative Journey"
          title="Evolving from Curiosity to"
          highlight="Content Systems"
          description="A transparent look at the stages shaping my craft across AI media, short-form storytelling, YouTube automation, and stock production."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical gradient line */}
          <div className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-purple-500 via-blue-500/60 to-transparent sm:left-4" />

          <div className="space-y-8">
            {PORTFOLIO_DATA.journey.map((item, idx) => (
              <motion.div
                key={item.stage}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative"
              >
                {/* Node dot */}
                <div className="absolute top-6 -left-[22px] flex h-5 w-5 items-center justify-center rounded-full border border-purple-400/60 bg-[#050507] shadow-[0_0_15px_rgba(139,92,246,0.6)] sm:-left-[32px]">
                  <span className="h-2 w-2 rounded-full bg-gradient-to-r from-purple-400 to-blue-400" />
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#0b0b12]/90 p-6 transition hover:border-purple-500/35 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 font-mono text-xs font-medium text-purple-300">
                      <Compass className="h-3.5 w-3.5" />
                      {item.stage}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
                      {item.phaseLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-white sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                    {item.description}
                  </p>

                  <ul className="mt-4 grid gap-2 border-t border-white/10 pt-4 sm:grid-cols-2">
                    {item.focusPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300 sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
