import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Film } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectCategory, type ProjectItem } from '../data/portfolio';
import { EXPO_EASE, SectionEyebrow, WordReveal } from './MotionPrimitives';
import { ProjectVisual } from './ProjectVisual';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack & ERP', 'Web & Commerce', 'UI & Creative'];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  // Ordered strictly: 1st row full 15 Pro, 2nd row full Zentry, 3rd row full MinimalKicks
  const videoReels = PORTFOLIO_DATA.projects.filter((p) => Boolean(p.videoUrl));
  const standardProjects = PORTFOLIO_DATA.projects.filter((p) => !p.videoUrl);

  const filteredStandard =
    activeCategory === 'All'
      ? standardProjects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="scroll-mt-16 py-24 sm:py-32">
      <div className="container-studio">
        <SectionEyebrow
          label="01 / Selected Work"
          rightText={`${PORTFOLIO_DATA.projects.length} Shipped Builds & Brands`}
        />

        {/* Section Header + Category Filter */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.35rem)] font-bold leading-[1.06] tracking-tight">
              <WordReveal
                text="Interactive demos, production ERPs & brands."
                italicWords={['demos,', 'brands.']}
              />
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[var(--ink-secondary)]">
              Featuring full-row live demo reels for Apple iPhone 15 Pro 3D, Zentry, and
              MinimalKicks, followed by live client websites, AI platforms, and business ERPs.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex shrink-0 flex-wrap sm:flex-nowrap gap-1 self-start rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-1"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative whitespace-nowrap rounded-lg px-3.5 py-2 font-mono-tech text-[11px] tracking-[0.08em] uppercase transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-[var(--accent-ink)] font-semibold'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[var(--accent)]"
                    />
                  ) : null}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Stacked Full-Row Live Video Walkthroughs (Row 1: 15 Pro, Row 2: Zentry, Row 3: MinimalKicks) */}
        {activeCategory === 'All' && videoReels.length > 0 ? (
          <div className="mb-14 space-y-6">
            <div className="flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[var(--accent)]">
              <Film className="h-3.5 w-3.5" />
              <span>Featured Full-Row Live Demo Walkthroughs (15 Pro · Zentry · MinimalKicks)</span>
            </div>

            {videoReels.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EXPO_EASE }}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open video case study for ${project.title}`}
                className="group grid grid-cols-1 items-center gap-6 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 sm:p-7 lg:grid-cols-12 lg:gap-8 transition-all duration-300 hover:border-[var(--accent)]/60 hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                {/* Left 7 Columns: Full Widescreen Video Player */}
                <div className="lg:col-span-7">
                  <ProjectVisual
                    images={project.images}
                    title={project.title}
                    videoUrl={project.videoUrl}
                  />
                </div>

                {/* Right 5 Columns: Specs, Highlights & Metrics */}
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px] tracking-[0.1em] uppercase text-[var(--ink-muted)]">
                      <span className="flex items-center gap-2">
                        <span>
                          Row 0{idx + 1} · {project.category}
                        </span>
                        <span className="rounded border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent)]">
                          {project.deliveryType}
                        </span>
                      </span>
                      <span>{project.year}</span>
                    </div>

                    <div className="mt-3 flex items-start justify-between gap-3">
                      <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl transition-colors group-hover:text-[var(--accent)]">
                        {project.title}
                      </h3>
                      <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[var(--ink-muted)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                    </div>

                    <p className="mt-1.5 font-serif-editorial italic text-xl text-[var(--ink-secondary)]">
                      {project.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {project.summary}
                    </p>

                    {/* Metrics */}
                    <div className="mt-6 grid grid-cols-3 gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3.5">
                      {project.metrics.map((metric) => (
                        <div key={metric.label}>
                          <div className="font-mono-tech text-[9.5px] tracking-[0.12em] uppercase text-[var(--ink-muted)]">
                            {metric.label}
                          </div>
                          <div className="mt-0.5 font-display text-base font-bold text-[var(--ink)]">
                            {metric.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 font-mono-tech text-[10.5px] text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono-tech text-[11px] tracking-[0.1em] uppercase text-[var(--accent)]">
                      Full Reel &amp; Case →
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : null}

        {/* Symmetrical 2-Column Horizontal Editorial Grid for All Client & Engineering Builds (04–13) */}
        <motion.div layout className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredStandard.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4, delay: idx * 0.03, ease: EXPO_EASE }}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open case study for ${project.title}`}
                className="group grid grid-cols-1 gap-5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:grid-cols-12 sm:items-center transition-all duration-300 hover:border-[var(--border-strong)] hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <div className="sm:col-span-5">
                  <ProjectVisual
                    images={project.images}
                    title={project.title}
                    videoUrl={activeCategory !== 'All' ? project.videoUrl : undefined}
                  />
                </div>

                <div className="flex flex-col justify-between sm:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10.5px] tracking-[0.1em] uppercase text-[var(--ink-muted)]">
                      <span className="flex items-center gap-1.5">
                        <span>
                          {project.index} · {project.category}
                        </span>
                        <span className="rounded border border-[var(--border-strong)] bg-[var(--bg)] px-1.5 py-0.5 text-[9.5px] text-[var(--accent)]">
                          {project.deliveryType}
                        </span>
                      </span>
                      <span>{project.year}</span>
                    </div>

                    <div className="mt-2 flex items-start justify-between gap-2">
                      <h3 className="font-display text-lg font-bold tracking-tight text-[var(--ink)] sm:text-xl transition-colors group-hover:text-[var(--accent)]">
                        {project.title}
                      </h3>
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                    </div>

                    <p className="mt-0.5 text-xs font-medium text-[var(--ink-secondary)]">
                      {project.subtitle}
                    </p>

                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono-tech text-[10px] tracking-[0.1em] uppercase text-[var(--accent)]">
                      {project.images.length > 1
                        ? `${project.images.length} Screens`
                        : 'Inspect'}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
