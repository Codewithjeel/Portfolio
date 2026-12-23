import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Film, Image as ImageIcon, X } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectItem } from '../data/portfolio';
import { EXPO_EASE } from './MotionPrimitives';

interface ProjectDossierModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectDossierModal({
  project,
  onClose,
  onSelectProject,
}: ProjectDossierModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [mediaMode, setMediaMode] = useState<'video' | 'image'>('image');

  useEffect(() => {
    setActiveImageIdx(0);
    setMediaMode(project?.videoUrl ? 'video' : 'image');
  }, [project?.id, project?.videoUrl]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const list = PORTFOLIO_DATA.projects;
        const idx = list.findIndex((p) => p.id === project.id);
        if (idx === -1) return;
        const nextIdx =
          e.key === 'ArrowRight'
            ? (idx + 1) % list.length
            : (idx - 1 + list.length) % list.length;
        onSelectProject(list[nextIdx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose, onSelectProject, project]);

  const currentIdx = project
    ? PORTFOLIO_DATA.projects.findIndex((p) => p.id === project.id)
    : -1;

  const navigateProject = (direction: -1 | 1) => {
    if (currentIdx === -1) return;
    const list = PORTFOLIO_DATA.projects;
    const next = list[(currentIdx + direction + list.length) % list.length];
    onSelectProject(next);
  };

  const activeScreen = project?.images[activeImageIdx] ?? project?.images[0];

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-dossier-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6 no-print"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EXPO_EASE }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="dossier-title"
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg)] p-6 shadow-2xl sm:p-10"
          >
            {/* Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-5">
              <div className="flex items-center gap-3 font-mono-tech text-xs tracking-[0.16em] uppercase text-[var(--ink-muted)]">
                <span className="font-semibold text-[var(--accent)]">CASE {project.index}</span>
                <span>/</span>
                <span>{project.category}</span>
                <span>/</span>
                <span>{project.year}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigateProject(-1)}
                  aria-label="Previous project"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--ink)] transition hover:border-[var(--accent)] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateProject(1)}
                  aria-label="Next project"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--ink)] transition hover:border-[var(--accent)] cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="ml-2 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--ink)] transition hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Title & Subtitle */}
            <div className="mt-7">
              <h2
                id="dossier-title"
                className="font-display text-3xl font-bold tracking-tight sm:text-5xl"
              >
                {project.title}
              </h2>
              <p className="mt-2 font-serif-editorial italic text-2xl text-[var(--ink-secondary)] sm:text-3xl">
                {project.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap gap-6 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                <div>
                  <span>ROLE: </span>
                  <span className="text-[var(--ink)]">{project.role}</span>
                </div>
                <div>
                  <span>SCOPE: </span>
                  <span className="text-[var(--ink)]">{project.duration}</span>
                </div>
              </div>
            </div>

            {/* Interactive Media Showcase (Video Demo or Multi-Screen Gallery) */}
            <div className="mt-7 space-y-4">
              {project.videoUrl ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMediaMode('video')}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 font-mono-tech text-xs uppercase tracking-[0.1em] transition cursor-pointer ${
                      mediaMode === 'video'
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)] font-semibold'
                        : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)]'
                    }`}
                  >
                    <Film className="h-3.5 w-3.5" />
                    Demo Video Reel
                  </button>
                  <button
                    type="button"
                    onClick={() => setMediaMode('image')}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 font-mono-tech text-xs uppercase tracking-[0.1em] transition cursor-pointer ${
                      mediaMode === 'image'
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)] font-semibold'
                        : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)]'
                    }`}
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    Still Preview
                  </button>
                </div>
              ) : null}

              {mediaMode === 'video' && project.videoUrl ? (
                <div className="overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[#0b0b0f]">
                  <div className="flex items-center justify-between border-b border-white/10 bg-[#14141b] px-4 py-2.5">
                    <span className="font-mono-tech text-[11px] text-white/80">
                      Live Interactive Demo Capture — {project.title}
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                      MP4 HD REEL
                    </span>
                  </div>
                  <video
                    src={project.videoUrl}
                    poster={activeScreen?.src}
                    controls
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="max-h-[440px] w-full bg-black object-contain"
                  />
                </div>
              ) : activeScreen ? (
                <div className="overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[#0b0b0f]">
                  <div className="flex items-center justify-between border-b border-white/10 bg-[#14141b] px-4 py-2.5">
                    <span className="font-mono-tech text-[11px] text-white/80">
                      {activeScreen.caption}
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-white/50">
                      SCREEN {activeImageIdx + 1} / {project.images.length}
                    </span>
                  </div>
                  <div className="max-h-[420px] w-full overflow-hidden bg-[#0e0e13]">
                    <img
                      src={activeScreen.src}
                      alt={activeScreen.caption}
                      className="h-full max-h-[420px] w-full object-contain object-center"
                    />
                  </div>
                </div>
              ) : null}

              {/* Multi-Screen Thumbnails Switcher */}
              {project.images.length > 1 ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {project.images.map((img, i) => {
                    const selected = mediaMode === 'image' && i === activeImageIdx;
                    return (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => {
                          setMediaMode('image');
                          setActiveImageIdx(i);
                        }}
                        className={`overflow-hidden rounded-xl border p-1.5 text-left transition cursor-pointer ${
                          selected
                            ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                            : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <img
                          src={img.src}
                          alt={img.caption}
                          className="h-20 w-full rounded-lg object-cover object-top"
                        />
                        <div className="mt-1.5 truncate px-1 font-mono-tech text-[10px] text-[var(--ink)]">
                          {i + 1}. {img.caption}
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : null}

              {/* Metrics Strip */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3"
                  >
                    <span className="font-mono-tech text-[11px] tracking-[0.15em] uppercase text-[var(--ink-muted)]">
                      {metric.label}
                    </span>
                    <span className="font-display text-xl font-bold text-[var(--ink)]">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Problem & Architecture */}
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <div className="font-mono-tech text-xs tracking-[0.18em] uppercase text-[var(--accent)]">
                  01 // Business Problem
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {project.problem}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <div className="font-mono-tech text-xs tracking-[0.18em] uppercase text-[var(--accent)]">
                  02 // Architecture &amp; Execution
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {project.architecture}
                </p>
              </div>
            </div>

            {/* Key Engineering Deliverables */}
            <div className="mt-7 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="font-mono-tech text-xs tracking-[0.18em] uppercase text-[var(--ink-muted)]">
                03 // Measurable Deliverables
              </div>
              <ul className="mt-4 space-y-3">
                {project.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-sm text-[var(--ink)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span className="leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Full Stack + Action Links */}
            <div className="mt-7 flex flex-col justify-between gap-5 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 py-1 font-mono-tech text-xs text-[var(--ink)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.externalUrl ? (
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-ink)] transition hover:brightness-110"
                >
                  {project.externalLabel || 'View Live Page'}
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
