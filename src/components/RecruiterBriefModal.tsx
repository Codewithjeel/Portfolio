import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Download, Github, Linkedin, Printer, X, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { EXPO_EASE } from './MotionPrimitives';

interface RecruiterBriefModalProps {
  open: boolean;
  onClose: () => void;
}

export function RecruiterBriefModal({ open, onClose }: RecruiterBriefModalProps) {
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const handleCopyPlaintext = async () => {
    const { identity, hirerSnapshot, expertise, projects, about, experience } = PORTFOLIO_DATA;
    const text = [
      `${identity.fullName.toUpperCase()} — ${identity.headlineRole}`,
      `Location: ${identity.location} | Phone: ${identity.contact.phone} | Email: ${identity.contact.email}`,
      `GitHub: ${identity.contact.githubUrl} | LinkedIn: ${identity.contact.linkedinUrl}`,
      `Owned Instagram Brands: @minimal_kicks & @aastha_lining_works`,
      '',
      'HIRING SNAPSHOT:',
      ...hirerSnapshot.map((s) => `- ${s.label}: ${s.value} (${s.detail})`),
      '',
      'TARGET ROLES:',
      identity.availability.targetRoles.join(' | '),
      '',
      'EXPERIENCE:',
      ...experience.map((e) => `- ${e.role} @ ${e.company} (${e.period}): ${e.achievements[0]}`),
      '',
      'CORE SKILLS:',
      ...expertise.map((e) => `- ${e.title}: ${e.tools.map((t) => t.name).join(', ')}`),
      '',
      'KEY SHIPPED PROJECTS:',
      ...projects.slice(0, 5).map((p) => `- ${p.title}: ${p.summary}`),
      '',
      'EDUCATION:',
      ...about.educationList.map((ed) => `- ${ed.degree} — ${ed.institution} (${ed.period}, ${ed.score})`),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2400);
    } catch {
      // Clipboard fallback
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="recruiter-brief-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EXPO_EASE }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="recruiter-brief-title"
            className="print-only-sheet relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--bg)] p-6 shadow-2xl sm:p-10"
          >
            {/* Top Toolbar */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-5">
              <div className="font-mono-tech text-xs tracking-[0.18em] uppercase text-[var(--accent)]">
                HR EXECUTIVE BRIEF // CANDIDATE EVALUATION
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyPlaintext}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3.5 py-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--ink)] transition hover:border-[var(--accent)] cursor-pointer"
                >
                  {copiedSummary ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Copied Brief</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Summary</span>
                    </>
                  )}
                </button>

                <a
                  href={PORTFOLIO_DATA.identity.resumePdfUrl}
                  download="Jinal_Jinger_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] px-3.5 py-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink)] transition hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-ink)] transition hover:brightness-110 cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print View</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close recruiter brief"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--ink)] transition hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* CV Header */}
            <div className="mt-6 flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-end">
              <div>
                <h2
                  id="recruiter-brief-title"
                  className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
                >
                  {PORTFOLIO_DATA.identity.fullName}
                </h2>
                <p className="mt-1 font-serif-editorial italic text-2xl text-[var(--accent)]">
                  {PORTFOLIO_DATA.identity.headlineRole}
                </p>
              </div>

              <div className="space-y-1 font-mono-tech text-xs text-[var(--ink-secondary)] sm:text-right">
                <div className="flex items-center gap-2 sm:justify-end">
                  <Mail className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>{PORTFOLIO_DATA.identity.contact.email}</span>
                </div>
                <div className="flex items-center gap-2 sm:justify-end">
                  <Phone className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>{PORTFOLIO_DATA.identity.contact.phone}</span>
                </div>
                <div className="flex items-center gap-2 sm:justify-end">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>{PORTFOLIO_DATA.identity.location}</span>
                </div>
                <div className="flex items-center gap-2 sm:justify-end">
                  <Clock className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>{PORTFOLIO_DATA.identity.availability.status}</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-1 sm:justify-end">
                  <a
                    href={PORTFOLIO_DATA.identity.contact.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[var(--accent)]"
                  >
                    <Github className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>{PORTFOLIO_DATA.identity.contact.githubHandle}</span>
                  </a>
                  <a
                    href={PORTFOLIO_DATA.identity.contact.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[var(--accent)]"
                  >
                    <Linkedin className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>{PORTFOLIO_DATA.identity.contact.linkedinHandle}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Snapshot */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {PORTFOLIO_DATA.hirerSnapshot.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5"
                >
                  <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[var(--ink-muted)]">
                    {s.label}
                  </div>
                  <div className="mt-1 font-display text-xl font-extrabold">{s.value}</div>
                  <div className="text-[11px] text-[var(--ink-muted)]">{s.detail}</div>
                </div>
              ))}
            </div>

            {/* Target Roles & Profile */}
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-7">
                <h3 className="font-mono-tech text-xs font-semibold tracking-[0.16em] uppercase text-[var(--ink-muted)]">
                  EXECUTIVE SUMMARY
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {PORTFOLIO_DATA.about.bioLead} {PORTFOLIO_DATA.about.bioBody}
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 md:col-span-5">
                <h3 className="font-mono-tech text-xs font-semibold tracking-[0.16em] uppercase text-[var(--accent)]">
                  TARGET ROLE FIT
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-sm font-medium text-[var(--ink)]">
                  {PORTFOLIO_DATA.identity.availability.targetRoles.map((r) => (
                    <li key={r}>• {r}</li>
                  ))}
                </ul>
                <div className="mt-3 border-t border-[var(--border)] pt-2.5 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                  {PORTFOLIO_DATA.identity.availability.workStyle} ·{' '}
                  {PORTFOLIO_DATA.identity.availability.responseSla}
                </div>
              </div>
            </div>

            {/* Experience Compact */}
            <div className="mt-7">
              <h3 className="font-mono-tech text-xs font-semibold tracking-[0.16em] uppercase text-[var(--ink-muted)]">
                EXPERIENCE &amp; FOUNDER OWNERSHIP
              </h3>
              <div className="mt-3 space-y-4">
                {PORTFOLIO_DATA.experience.map((exp) => (
                  <div
                    key={exp.id}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <span className="font-display text-base font-bold text-[var(--ink)]">
                          {exp.role}
                        </span>
                        <span className="text-sm text-[var(--ink-secondary)]">
                          {' '}
                          — {exp.company}
                        </span>
                      </div>
                      <span className="font-mono-tech text-[11px] text-[var(--accent)]">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="mt-2 space-y-1 text-xs text-[var(--ink-secondary)]">
                      {exp.achievements.map((a) => (
                        <li key={a}>• {a}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="mt-7">
              <h3 className="font-mono-tech text-xs font-semibold tracking-[0.16em] uppercase text-[var(--ink-muted)]">
                EDUCATION
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {PORTFOLIO_DATA.about.educationList.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5"
                  >
                    <div className="font-mono-tech text-[10px] text-[var(--accent)]">
                      {edu.period}
                    </div>
                    <div className="mt-1 font-display text-sm font-bold text-[var(--ink)]">
                      {edu.degree}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                      {edu.institution}
                    </div>
                    <div className="mt-1.5 font-mono-tech text-[11px] font-semibold text-[var(--ink)]">
                      {edu.score}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Stack Matrix */}
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PORTFOLIO_DATA.expertise.map((pillar) => (
                <div
                  key={pillar.id}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold">{pillar.title}</span>
                    <span className="font-mono-tech text-xs text-[var(--accent)]">
                      {pillar.proficiency}%
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {pillar.tools.map((t) => (
                      <span
                        key={t.name}
                        className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--ink-secondary)]"
                      >
                        {t.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
