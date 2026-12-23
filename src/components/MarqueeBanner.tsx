import { PORTFOLIO_DATA } from '../data/portfolio';

export function MarqueeBanner() {
  const primary = [...PORTFOLIO_DATA.marqueeStrips.primary, ...PORTFOLIO_DATA.marqueeStrips.primary];
  const secondary = [
    ...PORTFOLIO_DATA.marqueeStrips.secondary,
    ...PORTFOLIO_DATA.marqueeStrips.secondary,
  ];

  return (
    <div
      aria-label="Core disciplines and technology stack ticker"
      className="pause-on-hover relative overflow-hidden border-y border-[var(--border)] bg-[var(--bg-subtle)] py-4 select-none"
    >
      {/* Track 1: Editorial Discipline Strip */}
      <div className="flex w-max animate-marquee-left items-center gap-8 whitespace-nowrap">
        {primary.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="font-display text-lg font-semibold tracking-tight uppercase text-[var(--ink)] sm:text-2xl">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          </div>
        ))}
      </div>

      {/* Track 2: Stack Counter-Scroll */}
      <div className="mt-2.5 flex w-max animate-marquee-right items-center gap-6 whitespace-nowrap">
        {secondary.map((tech, idx) => (
          <div key={`${tech}-${idx}`} className="flex items-center gap-6">
            <span className="font-mono-tech text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)]">
              {tech}
            </span>
            <span className="font-serif-editorial italic text-base text-[var(--accent)]">/</span>
          </div>
        ))}
      </div>
    </div>
  );
}
