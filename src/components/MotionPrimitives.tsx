import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

export const EXPO_EASE = [0.16, 1, 0.3, 1] as const;

interface SplitLineRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'h1' | 'h2' | 'h3' | 'p' | 'span';
  immediate?: boolean;
}

export function SplitLineReveal({
  children,
  delay = 0,
  className = '',
  as = 'div',
  immediate = false,
}: SplitLineRevealProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.05 });
  const visible = immediate || inView;
  const MotionTag = motion[as];

  return (
    <span
      ref={containerRef}
      className="block py-[0.04em]"
      style={{ overflowY: 'clip', overflowX: 'visible' }}
    >
      <MotionTag
        className={className}
        initial={prefersReduced ? { opacity: 0 } : { y: '105%', opacity: 0 }}
        animate={visible ? (prefersReduced ? { opacity: 1 } : { y: '0%', opacity: 1 }) : undefined}
        transition={{
          duration: prefersReduced ? 0.25 : 0.8,
          delay,
          ease: EXPO_EASE,
        }}
      >
        {children}
      </MotionTag>
    </span>
  );
}

interface WordRevealProps {
  text: string;
  className?: string;
  italicWords?: string[];
  delay?: number;
  immediate?: boolean;
}

export function WordReveal({
  text,
  className = '',
  italicWords = [],
  delay = 0,
  immediate = false,
}: WordRevealProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.05 });
  const visible = immediate || inView;
  const words = text.split(' ');
  const italicSet = new Set(italicWords.map((w) => w.replace(/[.,!?—]/g, '').toLowerCase()));

  return (
    <span ref={containerRef} className={`block ${className}`}>
      {words.map((word, idx) => {
        const cleanWord = word.replace(/[.,!?—]/g, '').toLowerCase();
        const isItalic = italicSet.has(cleanWord);
        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block align-bottom mr-[0.24em] py-[0.04em]"
            style={{ overflowY: 'clip', overflowX: 'visible' }}
          >
            <motion.span
              className={`inline-block ${
                isItalic
                  ? 'font-serif-editorial italic font-normal text-[var(--accent)] tracking-normal pr-[0.06em]'
                  : ''
              }`}
              initial={prefersReduced ? { opacity: 0 } : { y: '108%', opacity: 0 }}
              animate={
                visible ? (prefersReduced ? { opacity: 1 } : { y: '0%', opacity: 1 }) : undefined
              }
              transition={{
                duration: prefersReduced ? 0.2 : 0.72,
                delay: delay + idx * 0.04,
                ease: EXPO_EASE,
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  strength?: number;
  ariaLabel?: string;
  type?: 'button' | 'submit' | 'reset';
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  target,
  rel,
  strength = 0.2,
  ariaLabel,
  type = 'button',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 24, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 320, damping: 24, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          onClick={onClick}
          className={className}
        >
          {children}
        </a>
      ) : (
        <button type={type} aria-label={ariaLabel} onClick={onClick} className={className}>
          {children}
        </button>
      )}
    </motion.div>
  );
}

interface SectionEyebrowProps {
  label: string;
  rightText?: string;
}

export function SectionEyebrow({ label, rightText }: SectionEyebrowProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="mb-8 flex items-center gap-4">
      <span className="font-mono-tech text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--accent)] shrink-0">
        {label}
      </span>
      <motion.div
        className="h-px flex-1 bg-[var(--border)] origin-left"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: prefersReduced ? 0.1 : 0.85, ease: EXPO_EASE }}
      />
      {rightText ? (
        <span className="hidden sm:inline-block font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[var(--ink-muted)] shrink-0">
          {rightText}
        </span>
      ) : null}
    </div>
  );
}

interface KineticCounterProps {
  value: string;
}

export function KineticCounter({ value }: KineticCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || prefersReduced) {
      setDisplay(value);
      return;
    }

    const match = value.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
    const duration = 850;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = target * eased;
      setDisplay(`${prefix}${current.toFixed(decimals)}${suffix}`);
      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, prefersReduced, value]);

  return <span ref={ref}>{display}</span>;
}
