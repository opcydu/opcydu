import React, { useEffect, useRef, useState } from 'react';
import type { LocaleDictionary, ProjectTranslation } from '../data/i18n';
import { ArrowLeftIcon, ArrowRightIcon } from './Icons';

interface ProjectsSectionProps {
  t: LocaleDictionary;
}

const ProjectArtwork: React.FC<{
  kind: ProjectTranslation['id'];
  suffix: string;
  otherLabel: string;
}> = ({ kind, suffix, otherLabel }) => {
  if (kind === 'brain-ilussion') {
    const bgId = `bi-bg-${suffix}`;
    const ringId = `bi-ring-${suffix}`;
    return (
      <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id={bgId} cx="0.5" cy="0.5" r="0.65">
            <stop offset="0%" style={{ stopColor: 'var(--bi-bg-0)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--bi-bg-1)' }} />
          </radialGradient>
          <linearGradient id={ringId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" style={{ stopColor: 'var(--accent-o)' }} />
            <stop offset="55%" style={{ stopColor: 'var(--accent-c)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--accent-o)' }} />
          </linearGradient>
        </defs>
        <rect className="artwork-bg-rect" width="400" height="240" fill={`url(#${bgId})`} />
        <g fill="none" stroke={`url(#${ringId})`} opacity="0.62">
          <ellipse cx="200" cy="120" rx="170" ry="96" strokeWidth="1.2" strokeDasharray="6 8" />
          <ellipse cx="200" cy="120" rx="138" ry="76" strokeWidth="1.4" />
          <ellipse cx="200" cy="120" rx="108" ry="56" strokeWidth="1.6" strokeDasharray="10 6" />
          <ellipse cx="200" cy="120" rx="76" ry="38" strokeWidth="1.8" opacity="0.85" />
          <circle cx="200" cy="120" r="92" strokeWidth="0.9" opacity="0.35" />
          <circle cx="200" cy="120" r="142" strokeWidth="0.9" opacity="0.25" />
        </g>
        <g style={{ fill: 'var(--accent-c)' }} opacity="0.7">
          <circle cx="94" cy="120" r="3" />
          <circle cx="306" cy="120" r="3" />
          <circle cx="200" cy="44" r="3" />
          <circle cx="200" cy="196" r="3" />
        </g>
        <text
          x="200"
          y="130"
          textAnchor="middle"
          fontFamily="IBM Plex Mono, monospace"
          fontWeight="700"
          fontSize="32"
          fill="#EDEFF5"
          letterSpacing="-1"
        >
          BRAIN-ILUSSION
        </text>
      </svg>
    );
  }

  if (kind === 'menu-na-tydzien') {
    const bgId = `dl-bg-${suffix}`;
    const gridId = `dl-grid-${suffix}`;
    return (
      <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={bgId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" style={{ stopColor: 'var(--dl-bg-0)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--dl-bg-1)' }} />
          </linearGradient>
          <pattern id={gridId} width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              style={{ stroke: 'var(--accent-c)' }}
              strokeWidth="0.6"
              strokeOpacity="0.24"
            />
          </pattern>
        </defs>
        <rect className="artwork-bg-rect" width="400" height="240" fill={`url(#${bgId})`} />
        <rect width="400" height="240" fill={`url(#${gridId})`} />
        <g style={{ stroke: 'var(--accent-o)' }} fill="none" strokeWidth="1.4" opacity="0.78">
          <rect x="46" y="42" width="128" height="84" rx="8" strokeDasharray="5 5" />
          <rect x="206" y="64" width="146" height="104" rx="10" style={{ stroke: 'var(--accent-c)' }} />
          <path d="M 46 184 Q 140 124 220 172 T 360 156" stroke="#EDEFF5" strokeOpacity="0.55" />
          <line x1="174" y1="84" x2="206" y2="84" style={{ stroke: 'var(--accent-o)' }} />
          <circle cx="174" cy="84" r="3" style={{ fill: 'var(--accent-o)' }} />
          <circle cx="206" cy="84" r="3" style={{ fill: 'var(--accent-c)' }} />
        </g>
        <text
          x="200"
          y="212"
          textAnchor="middle"
          fontFamily="IBM Plex Mono, monospace"
          fontWeight="700"
          fontSize="30"
          fill="#EDEFF5"
          letterSpacing="-0.5"
        >
          menu-na-tydzien
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice">
      <rect className="artwork-bg-rect" width="400" height="240" fill="#0C0F14" />
      <g className="other-rot">
        <rect x="24" y="24" width="70" height="70" style={{ fill: 'var(--accent-o)' }} />
        <rect x="104" y="24" width="70" height="70" style={{ fill: 'var(--accent-c)' }} />
        <rect x="184" y="24" width="70" height="70" style={{ fill: 'var(--accent-3)' }} />
        <rect x="264" y="24" width="70" height="70" style={{ fill: 'var(--accent-4)' }} />
        <rect x="344" y="24" width="32" height="70" style={{ fill: 'var(--accent-5)' }} />
        <rect x="24" y="104" width="120" height="112" style={{ fill: 'var(--accent-3)' }} />
        <rect x="154" y="104" width="120" height="112" fill="#EDEFF5" />
        <rect x="284" y="104" width="92" height="112" style={{ fill: 'var(--accent-o)' }} />
      </g>
      <text
        x="214"
        y="175"
        textAnchor="middle"
        fontFamily="IBM Plex Mono, monospace"
        fontWeight="700"
        fontSize="22"
        fill="#0C0F14"
      >
        {otherLabel}
      </text>
    </svg>
  );
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ t }) => {
  const projects = t.projects.items;
  const [currentIdx, setCurrentIdx] = useState(0);
  const [displayIdx, setDisplayIdx] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'leaving' | 'entering'>('idle');
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLAnchorElement>(null);
  const timerRef = useRef<number | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const n = projects.length;
  const prevIdx = (currentIdx - 1 + n) % n;
  const nextIdx = (currentIdx + 1) % n;

  const swapDisplay = (targetIdx: number) => {
    if (targetIdx === displayIdx) return;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setPhase('leaving');
    timerRef.current = window.setTimeout(() => {
      setDisplayIdx(targetIdx);
      setPhase('entering');
      requestAnimationFrame(() => {
        setPhase('idle');
      });
    }, 270);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (document.documentElement.classList.contains('cmdk-open')) return;
      const section = sectionRef.current;
      if (!section) return;
      const r = section.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.5 || r.bottom < window.innerHeight * 0.5) return;
      if (e.key === 'ArrowLeft') {
        setCurrentIdx((c) => {
          const target = (c - 1 + n) % n;
          swapDisplay(target);
          return target;
        });
      } else if (e.key === 'ArrowRight') {
        setCurrentIdx((c) => {
          const target = (c + 1) % n;
          swapDisplay(target);
          return target;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, [n, displayIdx]);

  const handleStep = (dir: -1 | 1) => {
    const target = (currentIdx + dir + n) % n;
    setCurrentIdx(target);
    swapDisplay(target);
  };

  const handleStageMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType === 'touch') return;
    const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduceMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    stageRef.current.style.setProperty('--rx', `${(-ny * 4).toFixed(2)}deg`);
    stageRef.current.style.setProperty('--ry', `${(nx * 4).toFixed(2)}deg`);
  };

  const handleStageLeave = () => {
    if (!stageRef.current) return;
    stageRef.current.style.setProperty('--rx', '0deg');
    stageRef.current.style.setProperty('--ry', '0deg');
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    swipeStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      handleStep(dx < 0 ? 1 : -1);
    }
  };

  const activeProject = projects[displayIdx];
  const prevProject = projects[prevIdx];
  const nextProject = projects[nextIdx];
  const stageClass =
    phase === 'leaving' ? 'is-leaving' : phase === 'entering' ? 'is-entering' : '';

  return (
    <section
      className="projects-section"
      id="projects"
      ref={sectionRef}
      aria-label={t.projects.sectionLabel}
    >
      <div className="projects-title" data-reveal>
        // {t.projects.sectionLabel}
      </div>
      <div
        className="projects-grid"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <button
          className="projects-mobile-arrow projects-mobile-arrow--prev"
          type="button"
          aria-label={t.projects.prevAria}
          onClick={() => handleStep(-1)}
        >
          <svg
            viewBox="0 0 28 54"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M22 4L6 27L22 50"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          className="project-card project-side"
          type="button"
          aria-label={t.projects.prevAria}
          onMouseEnter={() => swapDisplay(prevIdx)}
          onMouseLeave={() => swapDisplay(currentIdx)}
          onFocus={() => swapDisplay(prevIdx)}
          onBlur={() => swapDisplay(currentIdx)}
          onClick={() => handleStep(-1)}
        >
          <div className="side-thumb">
            <ProjectArtwork
              kind={prevProject.id}
              suffix="prev"
              otherLabel={t.projects.otherLabel}
            />
          </div>
          <div>
            <div className="project-name">{prevProject.name}</div>
            <div className="project-arrow">
              <ArrowLeftIcon />
              {t.projects.previous}
            </div>
          </div>
        </button>

        <a
          className="project-card main"
          href={activeProject.url}
          target="_blank"
          rel="noopener noreferrer"
          ref={stageRef as React.RefObject<HTMLAnchorElement>}
          onPointerMove={handleStageMove}
          onPointerLeave={handleStageLeave}
          aria-label={`${activeProject.name} — ${t.projects.viewProject}`}
        >
          <div className={`project-visual ${stageClass}`}>
            <ProjectArtwork
              kind={activeProject.id}
              suffix="center"
              otherLabel={t.projects.otherLabel}
            />
          </div>
          <div className={`project-info ${stageClass}`}>
            <div className="project-name">{activeProject.name}</div>
            <div className="project-desc">{activeProject.desc}</div>
            <div className="project-arrow">{t.projects.viewProject}</div>
          </div>
          <div className="project-progress">
            <span>
              {String(currentIdx + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
            </span>
            <div className="project-progress-bar">
              <div
                className="project-progress-fill"
                style={{ width: `${((currentIdx + 1) / n) * 100}%` }}
              />
            </div>
          </div>
        </a>

        <button
          className="project-card project-side"
          type="button"
          aria-label={t.projects.nextAria}
          onMouseEnter={() => swapDisplay(nextIdx)}
          onMouseLeave={() => swapDisplay(currentIdx)}
          onFocus={() => swapDisplay(nextIdx)}
          onBlur={() => swapDisplay(currentIdx)}
          onClick={() => handleStep(1)}
        >
          <div className="side-thumb">
            <ProjectArtwork
              kind={nextProject.id}
              suffix="next"
              otherLabel={t.projects.otherLabel}
            />
          </div>
          <div>
            <div className="project-name">{nextProject.name}</div>
            <div className="project-arrow">
              {t.projects.next}
              <ArrowRightIcon />
            </div>
          </div>
        </button>

        <button
          className="projects-mobile-arrow projects-mobile-arrow--next"
          type="button"
          aria-label={t.projects.nextAria}
          onClick={() => handleStep(1)}
        >
          <svg
            viewBox="0 0 28 54"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 4L22 27L6 50"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </section>
  );
};
