import { ArrowUp, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const year = CURRENT_YEAR;

  return (
    <footer className="border-t border-white/10 bg-[#040406] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1.5 text-center sm:items-start sm:text-left">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Sparkles className="h-4 w-4 text-purple-400" />
            <span>{PORTFOLIO_DATA.personal.name}</span>
          </div>
          <p className="text-xs text-zinc-500">
            AI Content Creator | Digital Content Producer | YouTube Automation Enthusiast
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-zinc-400">
          {PORTFOLIO_DATA.navLinks.slice(0, 6).map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-purple-300">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs text-zinc-500">
            &copy; {year} {PORTFOLIO_DATA.personal.name}
          </span>
          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition hover:border-purple-500/50 hover:text-white"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
