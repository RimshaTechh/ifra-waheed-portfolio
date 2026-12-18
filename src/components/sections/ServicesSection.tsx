import { ArrowUpRight, Check, Layers, MonitorPlay, Smartphone, Wand2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeading } from '../ui/SectionHeading';

const serviceIcons = {
  wand2: Wand2,
  youtube: MonitorPlay,
  smartphone: Smartphone,
  layers: Layers,
};

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute right-0 bottom-10 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="My Services"
          title="How I Help Bring"
          highlight="Digital Content to Life"
          description="Focused creative and production services built for digital creators, channels, and visual brands."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {PORTFOLIO_DATA.services.map((service, idx) => {
            const Icon = serviceIcons[service.iconName];
            return (
              <GlassCard key={service.id} delay={idx * 0.08} className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-500/30 bg-gradient-to-br from-purple-600/20 to-blue-600/25">
                      <Icon className="h-5 w-5 text-blue-300" />
                    </div>
                    <a
                      href="#contact"
                      aria-label={`Inquire about ${service.title}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-400 transition group-hover:border-purple-400/50 group-hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  <p className="font-mono text-xs font-medium text-purple-300">{service.tagline}</p>
                  <h3 className="mt-2 text-2xl font-bold text-white">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                  {service.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
