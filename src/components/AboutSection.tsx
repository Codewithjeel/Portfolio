import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { EXPO_EASE, SectionEyebrow, WordReveal } from './MotionPrimitives';

export function AboutSection() {
  const { about } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      className="scroll-mt-16 border-t border-[var(--border)] bg-[var(--bg-subtle)] py-24 sm:py-32"
    >
      <div className="container-studio">
        <SectionEyebrow label="04 / Background & Education" rightText="Academic & Working Principles" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Narrative & Academic History */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.3rem)] font-bold leading-[1.06] tracking-tight">
              <WordReveal
                text={`${about.titleLine1} ${about.titleItalic} ${about.titleLine2}`}
                italicWords={[about.titleItalic]}
              />
            </h2>

            <p className="mt-7 text-lg font-medium leading-relaxed text-[var(--ink)]">
              {about.bioLead}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
              {about.bioBody}
            </p>

            {/* Education Timeline Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, ease: EXPO_EASE }}
              className="mt-8 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-6"
            >
              <div className="flex items-center gap-2 font-mono-tech text-xs tracking-[0.16em] uppercase text-[var(--accent)]">
                <GraduationCap className="h-4 w-4" />
                <span>Education &amp; Credentials</span>
              </div>

              <div className="mt-5 space-y-4 divide-y divide-[var(--border)]">
                {about.educationList.map((edu, idx) => (
                  <div key={edu.degree} className={idx > 0 ? 'pt-4' : ''}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-[var(--ink)] sm:text-lg">
                        {edu.degree}
                      </h3>
                      <span className="font-mono-tech text-[11px] font-medium text-[var(--accent)]">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[var(--ink-secondary)]">{edu.institution}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[var(--ink)]">
                        {edu.score}
                      </span>
                      <span className="rounded-md border border-[var(--border)] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                        {edu.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: 4 Operating Principles */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6 lg:self-start">
            {about.principles.map((principle, idx) => (
              <motion.div
                key={principle.code}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: EXPO_EASE }}
                className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--border-strong)]"
              >
                <div>
                  <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[var(--accent)]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[var(--ink)]">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {principle.body}
                  </p>
                </div>
                <div className="mt-6 h-px w-full bg-[var(--border)]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
