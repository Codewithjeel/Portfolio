import { useRef } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { Briefcase, Layers, Sparkles, TrendingUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { EXPO_EASE, SectionEyebrow, WordReveal } from './MotionPrimitives';

const HR_HIGHLIGHTS = [
  {
    icon: Layers,
    label: 'Full-Stack + ERP Depth',
    title: 'Production Business Software',
    body: 'Proven track record shipping GST billing ERPs, CRM lead pipelines, CEO payroll dashboards, and Django analytics backends — not just landing pages.',
  },
  {
    icon: Sparkles,
    label: 'In-House Design + Video',
    title: 'Zero Handoff Bottlenecks',
    body: 'Creates logos, Canva promotional posters, UI/UX layouts, and high-engagement Reels video edits directly alongside front-end code.',
  },
  {
    icon: TrendingUp,
    label: 'Founder Accountability',
    title: 'Revenue & Conversion Focus',
    body: 'Solo-running @minimal_kicks and @aastha_lining_works means every website, post, and SEO improvement is built for measurable customer orders.',
  },
];

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  return (
    <section
      id="experience"
      className="scroll-mt-16 border-t border-[var(--border)] bg-[var(--bg)] py-24 sm:py-32"
    >
      <div className="container-studio">
        <SectionEyebrow
          label="05 / Experience & HR Fit"
          rightText="Agency Shipping + Venture Ownership"
        />

        <div className="mb-12 max-w-3xl">
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.35rem)] font-bold leading-[1.06] tracking-tight">
            <WordReveal
              text="Agency delivery paired with founder ownership."
              italicWords={['founder', 'ownership.']}
            />
          </h2>
        </div>

        {/* Scroll-Driven Timeline */}
        <div ref={timelineRef} className="relative pl-6 sm:pl-10">
          <div className="absolute bottom-2 left-2 top-2 w-px bg-[var(--border)] sm:left-3" />
          <motion.div
            style={prefersReduced ? undefined : { scaleY: scrollYProgress }}
            className="absolute bottom-2 left-2 top-2 w-px origin-top bg-[var(--accent)] sm:left-3"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {PORTFOLIO_DATA.experience.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EXPO_EASE }}
                className="relative flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
                    <div className="flex items-center gap-2 font-mono-tech text-xs tracking-[0.14em] uppercase text-[var(--accent)]">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{exp.period}</span>
                    </div>
                    <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                      {exp.type}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[var(--ink)]">
                    {exp.role}
                  </h3>
                  <p className="mt-1 font-serif-editorial italic text-xl text-[var(--ink-secondary)]">
                    {exp.company} — {exp.location}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {exp.achievements.map((ach) => (
                      <li key={ach} className="flex items-start gap-2.5 text-sm text-[var(--ink)]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span className="leading-relaxed">{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4">
                  {exp.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-secondary)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* HR Shortlist Strengths */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HR_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: EXPO_EASE }}
                className="rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-6"
              >
                <div className="flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[var(--accent)]">
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {item.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
