import { useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { ProjectScreenshot } from '../data/portfolio';

interface ProjectVisualProps {
  images: ProjectScreenshot[];
  title: string;
  videoUrl?: string;
}

export function ProjectVisual({ images, title, videoUrl }: ProjectVisualProps) {
  const cover = images[0];
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  const handleTogglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setPaused(false);
    } else {
      vid.pause();
      setPaused(true);
    }
  };

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[var(--border)] bg-[#0f0f12] text-[#eceae4]">
      {/* Minimal Studio Frame Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 bg-[#151519] px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
          <span className="ml-2 truncate font-mono-tech text-[10px] tracking-[0.1em] uppercase text-white/55 max-w-[180px] sm:max-w-[280px]">
            {title}
          </span>
        </div>

        <span className="flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[var(--accent)]">
          {videoUrl ? (
            <>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Demo Reel</span>
            </>
          ) : images.length > 1 ? (
            `${images.length} Screens`
          ) : (
            'Preview'
          )}
        </span>
      </div>

      {/* Real Video Reel or Screenshot */}
      <div className="relative h-[calc(100%-32px)] w-full overflow-hidden bg-[#101014]">
        {videoUrl ? (
          <>
            <video
              ref={videoRef}
              src={videoUrl}
              poster={cover?.src}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="h-full w-full object-cover object-top"
            />
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={paused ? `Play ${title} demo` : `Pause ${title} demo`}
              className="absolute bottom-3 right-3 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-sm transition hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
            >
              {paused ? <Play className="h-3.5 w-3.5 ml-0.5" /> : <Pause className="h-3.5 w-3.5" />}
            </button>
          </>
        ) : cover ? (
          <img
            src={cover.src}
            alt={cover.caption || title}
            loading="lazy"
            className="h-full w-full object-cover object-top brightness-[0.93] contrast-[1.02] transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:brightness-100"
          />
        ) : null}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        {cover ? (
          <div className="pointer-events-none absolute bottom-2 left-3 right-12">
            <span className="block truncate font-mono-tech text-[10px] tracking-[0.04em] text-white/80">
              {cover.caption}
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
