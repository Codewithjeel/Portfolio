import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Instagram,
  Linkedin,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { EXPO_EASE, KineticCounter, MagneticButton } from './MotionPrimitives';

interface HeroProps {
  ready: boolean;
  onOpenRecruiterBrief: () => void;
}

export function Hero({ ready, onOpenRecruiterBrief }: HeroProps) {
  const prefersReduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PORTFOLIO_DATA.identity.rotatingTitles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.identity.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_DATA.identity.contact.email}`;
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between bg-architectural-grid pt-24 pb-10 sm:pt-28 sm:pb-14"
    >
      <div className="container-studio relative z-10 flex flex-1 flex-col justify-between">
        {/* Top Metadata Row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.6, ease: EXPO_EASE }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-5"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1.5 font-mono-tech text-[11px] font-medium tracking-[0.12em] uppercase text-[var(--ink)]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {PORTFOLIO_DATA.identity.availability.status}
            </span>
            <span className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[var(--ink-muted)]">
              {PORTFOLIO_DATA.identity.location}
            </span>
          </div>

          {/* Kinetic Role Ticker */}
          <div className="flex w-full items-center gap-2.5 font-mono-tech text-xs tracking-[0.12em] uppercase sm:w-auto">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
            <div className="relative h-6 min-w-0 flex-1 overflow-hidden sm:w-80 sm:flex-none">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={prefersReduced ? { opacity: 0 } : { y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { y: -12, opacity: 0 }}
                  transition={{ duration: 0.22, ease: EXPO_EASE }}
                  className="absolute inset-0 flex items-center truncate font-medium text-[var(--ink-secondary)] sm:justify-end"
                >
                  {PORTFOLIO_DATA.identity.rotatingTitles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Main Studio Grid (Full Widescreen Span) */}
        <div className="my-auto py-10 sm:py-14">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            {/* Left Primary Display Statement */}
            <div className="lg:col-span-8">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.55, delay: 0.08, ease: EXPO_EASE }}
                className="mb-5 font-mono-tech text-xs tracking-[0.18em] uppercase text-[var(--accent)]"
              >
                {PORTFOLIO_DATA.identity.fullName} — {PORTFOLIO_DATA.identity.headlineRole}
              </motion.p>

              <h1 className="font-display text-[clamp(2.35rem,5.2vw,5.15rem)] font-bold leading-[1.01] tracking-[-0.035em] text-[var(--ink)]">
                <span className="block py-[0.03em]" style={{ overflowY: 'clip', overflowX: 'visible' }}>
                  <motion.span
                    className="block"
                    initial={prefersReduced ? { opacity: 0 } : { y: '105%' }}
                    animate={ready ? { y: '0%', opacity: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.1, ease: EXPO_EASE }}
                  >
                    Full-stack systems
                  </motion.span>
                </span>

                <span className="block py-[0.03em]" style={{ overflowY: 'clip', overflowX: 'visible' }}>
                  <motion.span
                    className="block"
                    initial={prefersReduced ? { opacity: 0 } : { y: '105%' }}
                    animate={ready ? { y: '0%', opacity: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.18, ease: EXPO_EASE }}
                  >
                    &amp;{' '}
                    <span className="font-serif-editorial italic font-normal text-[1.12em] text-[var(--accent)] pr-2">
                      distinctive
                    </span>
                    brands.
                  </motion.span>
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={ready ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.75, delay: 0.28, ease: EXPO_EASE }}
                className="mt-7 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg"
              >
                {PORTFOLIO_DATA.identity.heroManifesto}
              </motion.p>

              {/* Action Bar */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={ready ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.75, delay: 0.36, ease: EXPO_EASE }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <MagneticButton
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--ink)] px-5 py-3 font-mono-tech text-xs font-semibold tracking-[0.12em] uppercase text-[var(--bg)] transition hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                >
                  <span>Selected Work</span>
                  <ArrowDownRight className="h-4 w-4" />
                </MagneticButton>

                <MagneticButton
                  onClick={onOpenRecruiterBrief}
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-3 font-mono-tech text-xs font-medium tracking-[0.1em] uppercase text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                >
                  <FileText className="h-4 w-4" />
                  <span>HR Resume View</span>
                </MagneticButton>

                <a
                  href={PORTFOLIO_DATA.identity.resumePdfUrl}
                  download="Jinal_Jinger_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-4 py-3 font-mono-tech text-xs font-medium tracking-[0.1em] uppercase text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>PDF Resume</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-3 font-mono-tech text-xs text-[var(--ink-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--ink)] cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span className="text-emerald-500">Copied email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{PORTFOLIO_DATA.identity.contact.email}</span>
                    </>
                  )}
                </button>
              </motion.div>
            </div>

            {/* Right Executive Dossier Card (Eliminates dead right space on 1920px screens) */}
            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.32, ease: EXPO_EASE }}
              className="lg:col-span-4 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-6"
            >
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3.5">
                <span className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[var(--accent)]">
                  Candidate Dossier
                </span>
                <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                  {PORTFOLIO_DATA.identity.availability.responseSla}
                </span>
              </div>

              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[var(--ink-muted)]">
                    Target Roles
                  </dt>
                  <dd className="mt-1 font-medium text-[var(--ink)]">
                    Full-Stack Developer · Frontend / React · Creative Brand Lead
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[var(--ink-muted)]">
                    Core Stack
                  </dt>
                  <dd className="mt-1 text-[var(--ink-secondary)]">
                    React.js, TypeScript, PHP, Python/Django, MySQL, REST APIs
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[var(--ink-muted)]">
                    Creative &amp; Growth
                  </dt>
                  <dd className="mt-1 text-[var(--ink-secondary)]">
                    Graphic Logos &amp; Posters, Reels Video Editing, SEO &amp; IG Operations
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-4">
                <a
                  href={PORTFOLIO_DATA.identity.contact.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile Codewithjeel"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono-tech text-[11px] text-[var(--ink)] transition hover:border-[var(--accent)]"
                >
                  <Github className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>Codewithjeel</span>
                </a>
                <a
                  href={PORTFOLIO_DATA.identity.contact.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile jinaljinger1711"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono-tech text-[11px] text-[var(--ink)] transition hover:border-[var(--accent)]"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://www.instagram.com/minimal_kicks/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono-tech text-[11px] text-[var(--ink)] transition hover:border-[var(--accent)]"
                >
                  <Instagram className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>@minimal_kicks</span>
                </a>
              </div>
            </motion.aside>
          </div>
        </div>

        {/* Bottom Instant Evaluation Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.42, ease: EXPO_EASE }}
          className="grid grid-cols-2 divide-x divide-y divide-[var(--border)] rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] sm:grid-cols-4 sm:divide-y-0"
        >
          {PORTFOLIO_DATA.hirerSnapshot.map((stat) => (
            <div key={stat.label} className="p-4 sm:px-6 sm:py-5">
              <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[var(--ink-muted)]">
                {stat.label}
              </div>
              <div className="mt-1 font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
                <KineticCounter value={stat.value} />
              </div>
              <div className="mt-0.5 text-xs text-[var(--ink-secondary)]">{stat.detail}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
