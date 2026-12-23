import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] pt-14 pb-10 no-print">
      <div className="container-studio">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border)] pb-10 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono-tech text-xs tracking-[0.18em] uppercase text-[var(--accent)]">
              Full-Stack Engineering · Design · Digital Media
            </div>
            <div className="mt-3 font-display text-[clamp(2.5rem,7vw,6.2rem)] font-bold leading-[0.9] tracking-tight text-[var(--ink)]">
              {PORTFOLIO_DATA.identity.fullName}
              <span className="font-serif-editorial italic font-normal text-[var(--accent)]">.</span>
            </div>
          </div>

          <a
            href="#top"
            aria-label="Scroll back to top"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] self-start sm:self-end"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-xs text-[var(--ink-muted)]">
          <span>
            © {new Date().getFullYear()} {PORTFOLIO_DATA.identity.fullName} — Vadodara, Gujarat.
          </span>
          <span>Open to Full-Stack, Frontend &amp; Creative Brand Roles</span>
        </div>
      </div>
    </footer>
  );
}
