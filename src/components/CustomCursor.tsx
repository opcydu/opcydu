import React, { useEffect, useRef } from 'react';

/**
 * Minimal, razor-sharp custom pointer cursor.
 * Zero awkward floating brackets, zero lagging purple square blobs, zero white circle.
 * Tracks pointer at 1:1 with a clean tailored SVG arrow that smoothly shifts
 * from crisp ink/ivory to the signature blue-violet gradient on interactive hover,
 * accompanied by a subtle hairline pulse on click.
 */
export const CustomCursor: React.FC = () => {
  const pointerRef = useRef<HTMLDivElement>(null);
  const rippleHostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const pointer = pointerRef.current;
    const rippleHost = rippleHostRef.current;

    if (!finePointer || reduceMotion || !pointer || !rippleHost) {
      return;
    }

    root.classList.add('cursor-on');
    let mx = -100;
    let my = -100;
    let rafId = 0;
    let dirty = false;

    const render = () => {
      if (dirty) {
        pointer.style.transform = `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0)`;
        dirty = false;
      }
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    const isInteractive = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest(
          'a, button, [role="button"], .project-card, .build-tag, .alias, .alias-final, .social-btn, .sc-9, .hero-brand, [data-theme-value], [data-lang-value]'
        )
      );
    };

    const isTextTarget = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return Boolean(target.closest('input, textarea, [contenteditable="true"]'));
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      mx = e.clientX;
      my = e.clientY;
      dirty = true;
      root.classList.remove('cursor-off');

      const overText = isTextTarget(e.target);
      root.classList.toggle('cursor-text', overText);
      const hovering = !overText && isInteractive(e.target);
      pointer.classList.toggle('is-hovering', hovering);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointer.classList.add('is-pressed');

      const pulse = document.createElement('span');
      pulse.className = 'cursor-click-ring';
      pulse.style.left = `${e.clientX}px`;
      pulse.style.top = `${e.clientY}px`;
      rippleHost.appendChild(pulse);
      window.setTimeout(() => pulse.remove(), 870);
    };

    const onPointerUp = () => pointer.classList.remove('is-pressed');
    const onLeave = () => root.classList.add('cursor-off');
    const onEnter = () => root.classList.remove('cursor-off');

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      cancelAnimationFrame(rafId);
      root.classList.remove('cursor-on', 'cursor-off', 'cursor-text');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, []);

  return (
    <>
      <div className="cursor-arrow-wrap" ref={pointerRef} aria-hidden="true" data-testid="custom-cursor">
        <svg viewBox="0 0 22 24" width="18" height="20">
          <defs>
            <linearGradient id="cursorAccentGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" style={{ stopColor: 'var(--accent-o)' }} />
              <stop offset="100%" style={{ stopColor: 'var(--accent-c)' }} />
            </linearGradient>
          </defs>
          <path
            className="cursor-arrow-shape"
            d="M2.2 1.8L18.8 11.4L10.6 13.4L7.4 21.6L2.2 1.8Z"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="cursor-ripple-host" ref={rippleHostRef} aria-hidden="true" />
    </>
  );
};
