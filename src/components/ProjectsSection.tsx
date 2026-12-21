import React, { useEffect, useRef, useState } from 'react';
import type { LocaleDictionary, ProjectTranslation } from '../data/i18n';
import { ArrowLeftIcon, ArrowRightIcon } from './Icons';

interface ProjectsSectionProps {
  t: LocaleDictionary;
}

const ProjectArtwork: React.FC<{ kind: ProjectTranslation['id']; suffix: string }> = ({
  kind,
  suffix,
}) => {
  if (kind === 'framegen') {
    const patternId = `fg-frames-${suffix}`;
    const scanId = `fg-scan-g-${suffix}`;
    return (
      <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id={patternId} width="50" height="50" patternUnits="userSpaceOnUse">
            <rect width="50" height="50" fill="#0C0F14" />
            <rect x="3" y="3" width="44" height="44" fill="#5B8CFF" opacity="0.34" />
            <rect x="8" y="8" width="34" height="34" fill="#A78BFA" opacity="0.55" />
          </pattern>
          <linearGradient id={scanId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0" />
            <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="400" height="240" fill={`url(#${patternId})`} />
        <rect className="fg-scan" x="0" y="0" width="400" height="3" fill={`url(#${scanId})`} />
        <text
          x="200"
          y="132"
          textAnchor="middle"
          fontFamily="IBM Plex Mono, monospace"
          fontWeight="700"
          fontSize="52"
          fill="#EDEFF5"
          letterSpacing="-2"
        >
          FRAMEGEN
        </text>
      </svg>
    );
  }

  if (kind === 'flyhigh') {
    const skyId = `fh-sky-${suffix}`;
    const sunId = `fh-sun-${suffix}`;
    return (
      <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5B8CFF" />
            <stop offset="100%" stopColor="#A78BFA" />
          </linearGradient>
          <radialGradient id={sunId} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#EDEFF5" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#EDEFF5" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="240" fill={`url(#${skyId})`} />
        <circle cx="310" cy="150" r="70" fill={`url(#${sunId})`} />
        <ellipse cx="80" cy="70" rx="42" ry="10" fill="#EDEFF5" opacity="0.46" />
        <ellipse cx="320" cy="60" rx="52" ry="12" fill="#EDEFF5" opacity="0.36" />
        <path
          className="fh-dash"
          d="M20 210 C 100 110, 240 70, 380 40"
          fill="none"
          stroke="#EDEFF5"
          strokeOpacity="0.75"
          strokeWidth="1.5"
          strokeDasharray="5 8"
        />
        <g transform="translate(360 46) rotate(-12)">
          <g className="fh-plane">
            <path d="M0 0 L20 7 L0 14 L6 7 Z" fill="#EDEFF5" />
          </g>
        </g>
        <text
          x="200"
          y="215"
          textAnchor="middle"
          fontFamily="IBM Plex Mono, monospace"
          fontWeight="700"
          fontSize="30"
          fill="#EDEFF5"
          letterSpacing="-1"
        >
          FLYHIGH
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="240" fill="#0C0F14" />
      <g className="other-rot">
        <rect x="24" y="24" width="70" height="70" fill="#5B8CFF" />
        <rect x="104" y="24" width="70" height="70" fill="#A78BFA" />
        <rect x="184" y="24" width="70" height="70" fill="#4ADE80" />
        <rect x="264" y="24" width="70" height="70" fill="#22D3EE" />
        <rect x="344" y="24" width="32" height="70" fill="#F472B6" />
        <rect x="24" y="104" width="120" height="112" fill="#4ADE80" />
        <rect x="154" y="104" width="120" height="112" fill="#EDEFF5" />
        <rect x="284" y="104" width="92" height="112" fill="#5B8CFF" />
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
        OTHER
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
  const stageRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);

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
    }, 180);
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

  const handleStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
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
      <div className="projects-grid">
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
            <ProjectArtwork kind={prevProject.id} suffix="prev" />
          </div>
          <div>
            <div className="project-name">{prevProject.name}</div>
            <div className="project-arrow">
              <ArrowLeftIcon />
              {t.projects.previous}
            </div>
          </div>
        </button>

        <div
          className="project-card main"
          ref={stageRef}
          onPointerMove={handleStageMove}
          onPointerLeave={handleStageLeave}
        >
          <div className={`project-visual ${stageClass}`}>
            <ProjectArtwork kind={activeProject.id} suffix="center" />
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
        </div>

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
            <ProjectArtwork kind={nextProject.id} suffix="next" />
          </div>
          <div>
            <div className="project-name">{nextProject.name}</div>
            <div className="project-arrow">
              {t.projects.next}
              <ArrowRightIcon />
            </div>
          </div>
        </button>
      </div>
    </section>
  );
};
