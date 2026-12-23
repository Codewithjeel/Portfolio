import { motion } from 'framer-motion';
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { EXPO_EASE, SectionEyebrow, WordReveal } from './MotionPrimitives';

export function ClientServicesSection() {
  const { clientServices, identity } = PORTFOLIO_DATA;

  return (
    <section
      id="services"
      className="scroll-mt-16 border-t border-[var(--border)] bg-[var(--bg)] py-24 sm:py-32"
    >
      <div className="container-studio">
        <SectionEyebrow
          label="06 / Client Services & Delivery"
          rightText="How Businesses Work With Me"
        />

        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.35rem)] font-bold leading-[1.06] tracking-tight">
              <WordReveal
                text="Clear deliverables built for real ROI."
                italicWords={['real', 'ROI.']}
              />
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            Whether you need a high-converting storefront like FixMyKicks Delhi, a GST-ready business
            ERP, or ongoing posters, Reels, and Instagram management — every engagement follows a
            transparent delivery workflow.
          </p>
        </div>

        {/* 3 Client Packages */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {clientServices.packages.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: EXPO_EASE }}
              className="flex flex-col justify-between rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                    {pkg.code}
                  </span>
                  <span className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 font-mono-tech text-[10.5px] text-[var(--ink-secondary)]">
                    Est. {pkg.timeline}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[var(--ink)]">
                  {pkg.title}
                </h3>
                <p className="mt-1 font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  For: {pkg.idealFor}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {pkg.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {pkg.deliverables.map((del) => (
                    <li key={del} className="flex items-start gap-2.5 text-sm text-[var(--ink)]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[var(--border)] pt-4">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  Proven In: <span className="text-[var(--ink)]">{pkg.referenceWork}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={identity.contact.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--ink)] px-3.5 py-2.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--bg)] transition hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp Quote</span>
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-[var(--border-strong)] px-3.5 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--ink)] transition hover:border-[var(--accent)]"
                  >
                    <span>Brief</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 4-Step Delivery Process Strip */}
        <div className="mt-8 grid grid-cols-1 divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {clientServices.workflowSteps.map((wf) => (
            <div key={wf.step} className="p-5 sm:p-6">
              <div className="font-mono-tech text-[11px] tracking-[0.16em] text-[var(--accent)]">
                STEP {wf.step}
              </div>
              <div className="mt-1.5 font-display text-base font-bold text-[var(--ink)]">
                {wf.title}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {wf.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
