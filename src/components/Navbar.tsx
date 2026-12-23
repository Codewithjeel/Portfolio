import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { FileText, Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { EXPO_EASE } from './MotionPrimitives';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenRecruiterBrief: () => void;
}

const NAV_ITEMS = [
  { label: 'Work', href: '#work' },
  { label: 'Brands', href: '#brands' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'About', href: '#about' },
  { label: 'Timeline', href: '#experience' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ theme, onToggleTheme, onOpenRecruiterBrief }: NavbarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30, restDelta: 0.001 });
  const [activeSection, setActiveSection] = useState<string>('work');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: PORTFOLIO_DATA.identity.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setLocalTime(`${formatted} IST`);
      } catch {
        setLocalTime('ONLINE');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ids = NAV_ITEMS.map((n) => n.href.replace('#', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border)] bg-[var(--glass)] backdrop-blur-xl no-print">
      <div className="container-studio flex h-16 items-center justify-between gap-4">
        {/* Left Brand & Live Clock */}
        <div className="flex shrink-0 items-center gap-3">
          <a href="#top" className="group flex items-center gap-3 focus:outline-none">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface-elevated)] font-serif-editorial italic text-xl transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
              {PORTFOLIO_DATA.identity.monogram}
            </span>
            <div className="hidden sm:block leading-tight whitespace-nowrap">
              <div className="font-display text-sm font-semibold tracking-tight text-[var(--ink)]">
                {PORTFOLIO_DATA.identity.fullName}
              </div>
              <div className="flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[var(--ink-muted)] whitespace-nowrap">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500/85" />
                <span>{localTime}</span>
              </div>
            </div>
          </a>
        </div>

        {/* Center Navigation Links */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace('#', '');
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap px-3.5 py-2 font-mono-tech text-[11px] tracking-[0.12em] uppercase transition-colors ${
                  isActive
                    ? 'text-[var(--ink)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-3 bottom-1 h-[1.5px] rounded-full bg-[var(--accent)]"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Recruiter CV, Theme Toggle, Hire CTA */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenRecruiterBrief}
            className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3.5 py-2 font-mono-tech text-[11px] font-medium tracking-[0.1em] uppercase text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5 shrink-0" />
            <span>Resume / CV</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--ink)] transition hover:border-[var(--border-strong)] cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[var(--ink)] px-4 py-2 font-mono-tech text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--bg)] transition hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
          >
            <span>Contact</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <motion.div
        className="h-px w-full origin-left bg-[var(--accent)]"
        style={{ scaleX }}
      />

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EXPO_EASE }}
            className="overflow-hidden border-b border-[var(--border)] bg-[var(--bg)] lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-6">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-[var(--border)] py-3 font-display text-xl font-semibold"
                >
                  <span>{item.label}</span>
                  <span className="font-mono-tech text-xs text-[var(--accent)]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
              <div className="mt-4 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenRecruiterBrief();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] py-3 font-mono-tech text-xs uppercase tracking-[0.14em]"
                >
                  <FileText className="h-4 w-4" />
                  Open HR Resume Brief
                </button>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--ink)] py-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[var(--bg)]"
                >
                  Contact
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
