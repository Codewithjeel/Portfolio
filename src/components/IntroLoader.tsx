import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { EXPO_EASE } from './MotionPrimitives';

interface IntroLoaderProps {
  onComplete: () => void;
}

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setDone(true);
      onComplete();
      return;
    }

    const duration = 720;
    const start = performance.now();
    let raf = 0;

    const frame = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(frame);
      } else {
        setTimeout(() => {
          setDone(true);
          onComplete();
        }, 120);
      }
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [onComplete, prefersReduced]);

  return (
    <AnimatePresence>
      {!done ? (
        <motion.div
          key="intro-curtain"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: EXPO_EASE }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0c0c0e] px-6 py-8 text-[#eceae4] sm:px-14 sm:py-10 no-print"
        >
          <div className="flex items-center justify-between font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#7c7a74]">
            <span>{PORTFOLIO_DATA.identity.fullName} — Archive &amp; Works</span>
            <button
              type="button"
              onClick={() => {
                setDone(true);
                onComplete();
              }}
              className="rounded-full border border-white/15 px-3 py-1 text-[11px] text-[#b4b1a9] transition hover:border-[#c8a97e] hover:text-[#eceae4] cursor-pointer"
            >
              Skip
            </button>
          </div>

          <div className="my-auto">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.55, ease: EXPO_EASE }}
                className="font-display text-3xl font-bold tracking-tight sm:text-5xl md:text-6xl"
              >
                {PORTFOLIO_DATA.identity.fullName}{' '}
                <span className="font-serif-editorial italic font-normal text-[#c8a97e]">
                  Portfolio
                </span>
              </motion.p>
            </div>
            <p className="mt-2 font-mono-tech text-xs tracking-[0.18em] uppercase text-[#7c7a74]">
              Full-Stack Engineering · Brand Design · Visual Media
            </p>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-end justify-between">
              <span className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#7c7a74]">
                Loading Studio
              </span>
              <span className="font-mono-tech text-2xl font-medium tabular-nums sm:text-3xl">
                {String(progress).padStart(2, '0')}%
              </span>
            </div>
            <div className="h-px w-full overflow-hidden bg-white/10">
              <motion.div
                className="h-full bg-[#c8a97e]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
