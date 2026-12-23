import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { EXPO_EASE, SectionEyebrow, WordReveal } from './MotionPrimitives';

export function ExpertiseSection() {
  const [selectedId, setSelectedId] = useState<string>(PORTFOLIO_DATA.expertise[0].id);

  return (
    <section
      id="expertise"
      className="scroll-mt-16 border-t border-[var(--border)] bg-[var(--bg)] py-24 sm:py-32"
    >
      <div className="container-studio">
        <SectionEyebrow
          label="03 / Expertise & Stack"
          rightText="Full-Stack Engineering + Visual Production"
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Sticky Intro & Selector */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-bold leading-[1.06] tracking-tight">
              <WordReveal
                text="Depth across code, design & growth."
                italicWords={['code,', 'growth.']}
              />
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
              Hiring managers and clients can inspect core competencies below — from React, PHP,
              and Django backends to brand identity, Reels editing, and SEO.
            </p>

            <div className="mt-7 space-y-2">
              {PORTFOLIO_DATA.expertise.map((pillar) => {
                const active = selectedId === pillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setSelectedId(pillar.id)}
                    className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left transition cursor-pointer ${
                      active
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)]'
                        : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono-tech text-xs text-[var(--accent)]">
                        {pillar.index}
                      </span>
                      <span className="font-display text-sm font-semibold">{pillar.title}</span>
                    </div>
                    <span className="font-mono-tech text-xs tabular-nums">
                      {pillar.proficiency}%
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 2x2 Detailed Capability Grid on Widescreen */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-8">
            {PORTFOLIO_DATA.expertise.map((pillar, idx) => {
              const isHighlighted = selectedId === pillar.id;
              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.5, delay: idx * 0.05, ease: EXPO_EASE }}
                  onClick={() => setSelectedId(pillar.id)}
                  className={`flex flex-col justify-between rounded-xl border p-6 transition-colors cursor-pointer ${
                    isHighlighted
                      ? 'border-[var(--accent)] bg-[var(--surface-elevated)]'
                      : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[var(--accent)]">
                          {pillar.index} · Discipline
                        </span>
                        <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight">
                          {pillar.title}
                        </h3>
                      </div>
                      <span className="font-mono-tech text-lg font-medium text-[var(--ink)] tabular-nums">
                        {pillar.proficiency}%
                      </span>
                    </div>

                    {/* Subtle Progress Line */}
                    <div className="mt-4 h-px w-full overflow-hidden bg-[var(--border)]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pillar.proficiency}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.1, ease: EXPO_EASE }}
                        className="h-full bg-[var(--accent)]"
                      />
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {pillar.description}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {pillar.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[var(--ink)]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4">
                    {pillar.tools.map((tool) => (
                      <span
                        key={tool.name}
                        className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-secondary)]"
                      >
                        {tool.name}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
