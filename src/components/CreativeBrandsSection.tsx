import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Instagram, Palette, X, ZoomIn } from 'lucide-react';
import { PORTFOLIO_DATA, type PosterWorkItem } from '../data/portfolio';
import { EXPO_EASE, SectionEyebrow, WordReveal } from './MotionPrimitives';

type PosterFilter = 'All' | 'Client Posters' | 'Logos & Vectors';

export function CreativeBrandsSection() {
  const [posterFilter, setPosterFilter] = useState<PosterFilter>('All');
  const [activePoster, setActivePoster] = useState<PosterWorkItem | null>(null);

  const filteredPosters =
    posterFilter === 'All'
      ? PORTFOLIO_DATA.posterGallery
      : PORTFOLIO_DATA.posterGallery.filter((p) => p.category === posterFilter);

  useEffect(() => {
    if (!activePoster) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePoster(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePoster]);

  return (
    <section
      id="brands"
      className="scroll-mt-16 border-t border-[var(--border)] bg-[var(--bg-subtle)] py-24 sm:py-32"
    >
      <div className="container-studio">
        <SectionEyebrow
          label="02 / Ventures, Posters & Creative Media"
          rightText="Owned Instagram Pages · Canva Campaigns · Vector Logos"
        />

        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.35rem)] font-bold leading-[1.06] tracking-tight">
              <WordReveal
                text="Instagram ventures, Canva posters & brand vectors."
                italicWords={['Canva', 'vectors.']}
              />
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            I run two active Instagram brands solo while designing promotional Canva campaigns for
            UK and Indian businesses, vector mascots, and Reels video edits.
          </p>
        </div>

        {/* Owned Instagram Brands (2 Equal Columns) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PORTFOLIO_DATA.ownedBrands.map((brand, idx) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: idx * 0.07, ease: EXPO_EASE }}
              className="flex flex-col justify-between rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-1 font-mono-tech text-xs font-medium text-[var(--ink)]">
                    <Instagram className="h-3.5 w-3.5 text-[var(--accent)]" />
                    {brand.handle}
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                    {brand.ownership}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight">
                  {brand.name}
                </h3>
                <p className="mt-1 font-serif-editorial italic text-xl text-[var(--ink-secondary)]">
                  {brand.niche}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {brand.summary}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {brand.responsibilities.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono-tech text-[11px] text-[var(--ink)]"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  Live Instagram Page
                </span>
                <a
                  href={brand.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--ink)] px-3.5 py-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--bg)] transition hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                >
                  <span>Visit {brand.handle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Canva Posters, Restaurant Campaigns & Vector Mascots Gallery */}
        <div className="mt-12 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-8">
          <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 font-mono-tech text-xs tracking-[0.16em] uppercase text-[var(--accent)]">
                <Palette className="h-4 w-4" />
                <span>Canva Posters, Client Ads &amp; Vector Mascots</span>
              </div>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                Real social creatives designed for Indian House Coulsdon (UK), Dolphin Enterprise,
                and vector identity builds. Click any poster to view full size.
              </p>
            </div>

            <div className="inline-flex shrink-0 gap-1 self-start rounded-lg border border-[var(--border)] bg-[var(--bg)] p-1">
              {(['All', 'Client Posters', 'Logos & Vectors'] as PosterFilter[]).map((tab) => {
                const active = posterFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setPosterFilter(tab)}
                    className={`rounded-md px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.08em] transition cursor-pointer ${
                      active
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredPosters.map((poster) => (
                <motion.button
                  key={poster.id}
                  layout
                  type="button"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, ease: EXPO_EASE }}
                  onClick={() => setActivePoster(poster)}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)] text-left transition hover:border-[var(--accent)] cursor-pointer"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141418]">
                    <img
                      src={poster.src}
                      alt={`${poster.title} — ${poster.client}`}
                      loading="lazy"
                      className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/70 text-white opacity-0 transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between border-t border-[var(--border)] p-3.5">
                    <div>
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--accent)]">
                        {poster.client} · {poster.tool}
                      </div>
                      <div className="mt-1 font-display text-sm font-bold text-[var(--ink)]">
                        {poster.title}
                      </div>
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Poster Lightbox Modal */}
      <AnimatePresence>
        {activePoster ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePoster(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md no-print"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: EXPO_EASE }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg)] p-4 shadow-2xl"
            >
              <div className="mb-3 flex items-center justify-between border-b border-[var(--border)] pb-3">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                    {activePoster.client} · {activePoster.tool}
                  </div>
                  <div className="font-display text-lg font-bold text-[var(--ink)]">
                    {activePoster.title}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePoster(null)}
                  aria-label="Close poster preview"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex max-h-[72vh] items-center justify-center overflow-hidden rounded-xl bg-[#101014] p-2">
                <img
                  src={activePoster.src}
                  alt={activePoster.title}
                  className="max-h-[70vh] w-auto object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
