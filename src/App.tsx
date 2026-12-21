import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AliasesSection } from './components/AliasesSection';
import { CommandPalette } from './components/CommandPalette';
import { ContactFooter } from './components/ContactFooter';
import { ContourCanvas } from './components/ContourCanvas';
import { CustomCursor } from './components/CustomCursor';
import {
  FrayTransitionCanvas,
  type FrayTransitionHandle,
} from './components/FrayTransitionCanvas';
import { HeroSection } from './components/HeroSection';
import { Marquee } from './components/Marquee';
import { MobileMenu } from './components/MobileMenu';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { PromptSection } from './components/PromptSection';
import { ScatteredSection } from './components/ScatteredSection';
import type { ThemePref } from './components/ThemeSwitcher';
import {
  LANG_META,
  LANG_STORAGE_KEY,
  normalizeLang,
  TRANSLATIONS,
  type Lang,
} from './data/i18n';
import {
  computeFrayEnvelope,
  stepBowSpring,
} from './utils/frayEffect';
import {
  ANIM_SPEED_SCALE,
  computeInnerSectionScrollTarget,
  computeNextSectionIndex,
  easeInOutQuint,
  findClosestSectionIndex,
} from './utils/scrollPhysics';

const THEME_KEY = 'opcydu:theme';
const SECTION_IDS = ['hero', 'prompt', 'projects', 'scattered', 'aliases'];

function readThemePref(): ThemePref {
  try {
    const val = localStorage.getItem(THEME_KEY);
    if (val === 'light' || val === 'dark' || val === 'system') return val;
  } catch {
    // ignore storage errors
  }
  return 'system';
}

function readLangPref(): Lang {
  try {
    return normalizeLang(localStorage.getItem(LANG_STORAGE_KEY));
  } catch {
    return 'ru';
  }
}

export default function App() {
  const [themePref, setThemePref] = useState<ThemePref>(readThemePref);
  const [lang, setLang] = useState<Lang>(readLangPref);
  const [activeSection, setActiveSection] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);
  const [cmdkOpen, setCmdkOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const toastTimerRef = useRef<number | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const scrollThumbRef = useRef<HTMLDivElement>(null);
  const frayRef = useRef<FrayTransitionHandle>(null);
  const isFlippingRef = useRef(false);
  const flipRafRef = useRef(0);
  const flipTimersRef = useRef<number[]>([]);

  const t = TRANSLATIONS[lang];

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastVisible(false), 2200);
  }, []);

  const applyTheme = useCallback((pref: ThemePref) => {
    const root = document.documentElement;
    const prefersDark = Boolean(window.matchMedia?.('(prefers-color-scheme: dark)').matches);
    const dark = pref === 'dark' || (pref === 'system' && prefersDark);
    root.dataset.theme = dark ? 'dark' : 'light';
    root.dataset.themePref = pref;
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute('content', dark ? '#07080B' : '#F7F9F6');
    const iconHref = dark ? './favicon.svg' : './favicon-light.svg';
    document.getElementById('favicon-icon')?.setAttribute('href', iconHref);
    document.getElementById('favicon-shortcut')?.setAttribute('href', iconHref);
  }, []);

  const handleThemeChange = useCallback(
    (next: ThemePref) => {
      setThemePref(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        // ignore storage errors
      }
      applyTheme(next);
    },
    [applyTheme]
  );

  const handleCycleTheme = useCallback(() => {
    const next: ThemePref =
      themePref === 'light' ? 'dark' : themePref === 'dark' ? 'system' : 'light';
    handleThemeChange(next);
    const label =
      next === 'light' ? t.theme.light : next === 'dark' ? t.theme.dark : t.theme.system;
    showToast(`${t.toasts.themeChanged} ${label}`);
  }, [themePref, handleThemeChange, t, showToast]);

  const handleLangChange = useCallback(
    (next: Lang) => {
      setLang(next);
      try {
        localStorage.setItem(LANG_STORAGE_KEY, next);
      } catch {
        // ignore storage errors
      }
      const meta = LANG_META[next];
      document.documentElement.lang = meta.htmlLang;
      showToast(`${TRANSLATIONS[next].toasts.langChanged} ${meta.code}`);
    },
    [showToast]
  );

  useEffect(() => {
    applyTheme(themePref);
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!mq) return;
    const onChange = () => {
      if (readThemePref() === 'system') applyTheme('system');
    };
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, [themePref, applyTheme]);

  useEffect(() => {
    document.documentElement.lang = LANG_META[lang].htmlLang;
    document.title = t.meta.title;
    const desc = document.querySelector('meta[name="description"]');
    desc?.setAttribute('content', t.meta.description);
  }, [lang, t.meta.title, t.meta.description]);

  useEffect(() => {
    document.documentElement.classList.toggle('cmdk-open', cmdkOpen);
    document.documentElement.classList.toggle('menu-open', menuOpen);
  }, [cmdkOpen, menuOpen]);

  const clearFlipState = useCallback(() => {
    if (flipRafRef.current) {
      window.cancelAnimationFrame(flipRafRef.current);
      flipRafRef.current = 0;
    }
    flipTimersRef.current.forEach((id) => window.clearTimeout(id));
    flipTimersRef.current = [];
    document.querySelectorAll<HTMLElement>('section.is-flipping-out, section.is-flipping-in').forEach((s) => {
      s.classList.remove('is-flipping-out', 'is-flipping-in');
      s.style.removeProperty('--flip-shift');
    });
    frayRef.current?.clear();
  }, []);

  const animateScrollToY = useCallback(
    (
      rawTargetY: number,
      opts?: {
        fromSection?: HTMLElement | null;
        toSection?: HTMLElement | null;
        duration?: number;
        cooldown?: number;
        skipFray?: boolean;
      }
    ) => {
      const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const targetY = Math.max(0, Math.min(maxY, rawTargetY));
      const startY = window.scrollY;
      const distance = targetY - startY;
      const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      if (reduceMotion || Math.abs(distance) < 4) {
        clearFlipState();
        isFlippingRef.current = false;
        window.scrollTo(0, targetY);
        return;
      }

      clearFlipState();
      isFlippingRef.current = true;

      const duration = opts?.duration ?? Math.round(1280 * ANIM_SPEED_SCALE);
      const cooldown = opts?.cooldown ?? Math.round(150 * ANIM_SPEED_SCALE);
      const skipFray = Boolean(opts?.skipFray);
      const dir: 1 | -1 = distance >= 0 ? 1 : -1;
      const fromEl = opts?.fromSection ?? null;
      const toEl = opts?.toSection ?? null;
      const vh = window.innerHeight;

      if (fromEl && fromEl !== toEl) {
        fromEl.style.setProperty('--flip-shift', `${dir * -28}px`);
        fromEl.classList.add('is-flipping-out');
      }
      if (toEl && toEl !== fromEl) {
        toEl.style.setProperty('--flip-shift', `${dir * 26}px`);
        toEl.classList.add('is-flipping-in');
      }

      const startTime = performance.now();
      let prevTime = startTime;
      let virtualElapsed = 0;
      let prevEased = 0;
      let bow = 0;
      let bowVel = 0;
      let revealedTarget = false;

      const step = (now: number) => {
        const rawDt = (now - prevTime) / 1000;
        prevTime = now;
        const dtSec = Math.min(Math.max(rawDt, 1 / 240), 0.05);
        virtualElapsed += dtSec * 1000;

        const progress = Math.min(1, virtualElapsed / duration);
        const eased = easeInOutQuint(progress);
        const easedVel = (eased - prevEased) / dtSec;
        prevEased = eased;

        window.scrollTo(0, startY + distance * eased);

        if (!skipFray) {
          // Compute damped spring bow matching the curved horizon wave
          const targetBow = Math.max(
            -vh * 0.14,
            Math.min(vh * 0.16, dir * easedVel * vh * 0.05)
          );
          const spring = stepBowSpring(bow, bowVel, targetBow, dtSec, easedVel / 1.5);
          bow = spring.value;
          bowVel = spring.velocity;

          const edgeY = dir === 1 ? vh * (1 - eased) : vh * eased;
          const envelope = computeFrayEnvelope(progress);

          frayRef.current?.render({
            edgeY,
            dir,
            intensity: envelope,
            bow,
            cornerRadius: 20,
          });
        }

        if (!revealedTarget && progress >= 0.36 && toEl) {
          revealedTarget = true;
          toEl.classList.remove('is-flipping-in');
        }

        if (progress < 1) {
          flipRafRef.current = window.requestAnimationFrame(step);
          return;
        }

        flipRafRef.current = 0;
        frayRef.current?.clear();
        if (fromEl) {
          fromEl.classList.remove('is-flipping-out');
          fromEl.style.removeProperty('--flip-shift');
        }
        if (toEl) {
          toEl.classList.remove('is-flipping-in');
          toEl.style.removeProperty('--flip-shift');
        }

        const unlockTimer = window.setTimeout(() => {
          isFlippingRef.current = false;
        }, cooldown);
        flipTimersRef.current.push(unlockTimer);
      };

      flipRafRef.current = window.requestAnimationFrame(step);
    },
    [clearFlipState]
  );

  const flipToElement = useCallback(
    (targetEl: HTMLElement, duration = Math.round(1280 * ANIM_SPEED_SCALE)) => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>('section'));
      const rects = sections.map((s) => s.getBoundingClientRect());
      const currentIdx = findClosestSectionIndex(rects, window.innerHeight);
      const fromSection = sections[currentIdx] ?? null;
      const toSection = targetEl.tagName === 'SECTION' ? targetEl : null;
      const targetY = targetEl.id === 'hero' ? 0 : targetEl.offsetTop;
      animateScrollToY(targetY, { fromSection, toSection, duration });
    },
    [animateScrollToY]
  );

  const scrollToId = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      flipToElement(el, Math.round(1300 * ANIM_SPEED_SCALE));
    },
    [flipToElement]
  );

  const handleBackToTop = useCallback(() => {
    const hero = document.getElementById('hero');
    const sections = Array.from(document.querySelectorAll<HTMLElement>('section'));
    const rects = sections.map((s) => s.getBoundingClientRect());
    const fromSection = sections[findClosestSectionIndex(rects, window.innerHeight)] ?? null;
    animateScrollToY(0, {
      fromSection,
      toSection: hero,
      duration: Math.round(1380 * ANIM_SPEED_SCALE),
    });
  }, [animateScrollToY]);

  useEffect(() => {
    return () => {
      clearFlipState();
      isFlippingRef.current = false;
    };
  }, [clearFlipState]);

  const handleCopyLink = useCallback(() => {
    const url = window.location.href;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).then(
        () => showToast(t.toasts.linkCopied),
        () => showToast(t.toasts.copyFailed)
      );
      return;
    }
    showToast(t.toasts.copyFailed);
  }, [showToast, t.toasts.linkCopied, t.toasts.copyFailed]);

  /* Global keyboard shortcut for Command Palette */
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMenuOpen(false);
        setCmdkOpen((v) => !v);
      } else if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  /* Slow, smooth section-by-section page flipping (wheel, vertical keys, & mobile touch) */
  useEffect(() => {
    const root = document.documentElement;
    const prefersReducedMotion = () =>
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

    const syncFlipScrollClass = () => {
      const active = !cmdkOpen && !menuOpen && !prefersReducedMotion();
      root.classList.toggle('flip-scroll-active', active);
    };
    syncFlipScrollClass();

    const isScrollableOverlay = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest(
          '.cmdk-list, .mobile-menu, .lang-menu, .gh-menu, .theme-menu, input, textarea, select, [contenteditable="true"]'
        )
      );
    };

    const stepDirection = (dir: -1 | 1, allowInnerStep = false) => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>('section'));
      if (!sections.length) return false;
      const vh = window.innerHeight;
      const rects = sections.map((s) => s.getBoundingClientRect());
      const currentIdx = findClosestSectionIndex(rects, vh);
      const currentRect = rects[currentIdx];
      const lastSection = sections[sections.length - 1];
      const maxY = Math.max(0, document.documentElement.scrollHeight - vh);

      if (allowInnerStep && currentRect) {
        const innerTarget = computeInnerSectionScrollTarget(
          currentRect,
          window.scrollY,
          vh,
          dir
        );
        if (innerTarget !== null) {
          animateScrollToY(innerTarget, {
            fromSection: null,
            toSection: null,
            duration: Math.round(820 * ANIM_SPEED_SCALE),
            skipFray: true,
          });
          return true;
        }
      }

      if (dir === 1 && currentIdx === sections.length - 1) {
        if (window.scrollY < maxY - 24) {
          animateScrollToY(maxY, {
            fromSection: lastSection,
            toSection: null,
            duration: Math.round(920 * ANIM_SPEED_SCALE),
          });
          return true;
        }
        return false;
      }

      if (dir === -1 && window.scrollY > lastSection.offsetTop + 80) {
        animateScrollToY(lastSection.offsetTop, {
          fromSection: null,
          toSection: lastSection,
          duration: Math.round(920 * ANIM_SPEED_SCALE),
        });
        return true;
      }

      const nextIdx = computeNextSectionIndex(currentIdx, dir, sections.length);
      if (nextIdx === null) return false;

      const targetSection = sections[nextIdx];
      const targetY = nextIdx === 0 ? 0 : targetSection.offsetTop;
      animateScrollToY(targetY, {
        fromSection: sections[currentIdx],
        toSection: targetSection,
        duration: Math.round(1280 * ANIM_SPEED_SCALE),
      });
      return true;
    };

    const onWheel = (e: WheelEvent) => {
      if (cmdkOpen || menuOpen || e.ctrlKey || e.metaKey) return;
      if (prefersReducedMotion()) return;
      if (isScrollableOverlay(e.target)) return;
      if (Math.abs(e.deltaY) < 12) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.2) return;

      if (isFlippingRef.current) {
        e.preventDefault();
        return;
      }

      const dir: -1 | 1 = e.deltaY > 0 ? 1 : -1;
      if (stepDirection(dir, false)) {
        e.preventDefault();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (cmdkOpen || menuOpen || e.ctrlKey || e.metaKey || e.altKey) return;
      if (prefersReducedMotion()) return;
      if (isScrollableOverlay(e.target)) return;

      let dir: -1 | 1 | null = null;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') dir = 1;
      else if (e.key === 'ArrowUp' || e.key === 'PageUp') dir = -1;
      if (!dir) return;

      if (isFlippingRef.current) {
        e.preventDefault();
        return;
      }
      if (stepDirection(dir, false)) {
        e.preventDefault();
      }
    };

    // Mobile / touch gesture flipping matching desktop wheel choreography
    let touchActive = false;
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartTime = 0;
    let touchLastDy = 0;
    let touchAxis: 'none' | 'vertical' | 'horizontal' = 'none';
    let touchHandled = false;

    const resetTouch = () => {
      touchActive = false;
      touchAxis = 'none';
      touchHandled = false;
      touchLastDy = 0;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (cmdkOpen || menuOpen || prefersReducedMotion()) {
        resetTouch();
        return;
      }
      if (e.touches.length !== 1 || isScrollableOverlay(e.target)) {
        resetTouch();
        return;
      }
      const touch = e.touches[0];
      touchActive = true;
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
      touchStartTime = performance.now();
      touchLastDy = 0;
      touchAxis = 'none';
      touchHandled = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!touchActive || e.touches.length !== 1) return;
      if (cmdkOpen || menuOpen || prefersReducedMotion()) {
        resetTouch();
        return;
      }
      const touch = e.touches[0];
      const dx = touch.clientX - touchStartX;
      const dy = touchStartY - touch.clientY; // positive dy = swipe up = scroll down
      touchLastDy = dy;

      if (isFlippingRef.current) {
        if (Math.abs(dy) >= 6 || Math.abs(dx) >= 6) {
          e.preventDefault();
        }
        return;
      }

      if (touchAxis === 'none') {
        if (Math.hypot(dx, dy) < 8) return;
        touchAxis = Math.abs(dx) > Math.abs(dy) * 1.15 ? 'horizontal' : 'vertical';
      }

      if (touchAxis !== 'vertical') return;

      // Suppress native bouncy/inertia scrolling so touch flips cleanly like desktop
      e.preventDefault();

      if (!touchHandled && Math.abs(dy) >= 28) {
        const dir: -1 | 1 = dy > 0 ? 1 : -1;
        if (stepDirection(dir, true)) {
          touchHandled = true;
        }
      }
    };

    const onTouchEnd = () => {
      if (
        touchActive &&
        !touchHandled &&
        touchAxis === 'vertical' &&
        !isFlippingRef.current &&
        !cmdkOpen &&
        !menuOpen &&
        !prefersReducedMotion()
      ) {
        const elapsed = performance.now() - touchStartTime;
        if (elapsed < 280 && Math.abs(touchLastDy) >= 18) {
          const dir: -1 | 1 = touchLastDy > 0 ? 1 : -1;
          stepDirection(dir, true);
        }
      }
      resetTouch();
    };

    const motionMq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    motionMq?.addEventListener?.('change', syncFlipScrollClass);

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', resetTouch, { passive: true });
    return () => {
      root.classList.remove('flip-scroll-active');
      motionMq?.removeEventListener?.('change', syncFlipScrollClass);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', resetTouch);
    };
  }, [cmdkOpen, menuOpen, animateScrollToY]);

  /* Scroll progress + active section + custom scrollbar thumb */
  useEffect(() => {
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      const root = document.documentElement;
      const docH = root.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? (y / docH) * 100 : 0;
      if (progressRef.current) progressRef.current.style.width = `${pct.toFixed(2)}%`;

      const track = scrollTrackRef.current;
      const thumb = scrollThumbRef.current;
      if (track && thumb && root.scrollHeight > 0) {
        const trackH = track.offsetHeight;
        const thumbH = Math.max(0.12, window.innerHeight / root.scrollHeight) * trackH;
        const ratio = docH > 0 ? y / docH : 0;
        thumb.style.height = `${thumbH}px`;
        thumb.style.top = `${ratio * (trackH - thumbH)}px`;
      }

      const mid = y + window.innerHeight / 2;
      let current = SECTION_IDS[0];
      let matched = false;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (mid >= el.offsetTop && mid < el.offsetTop + el.offsetHeight) {
          current = id;
          matched = true;
          break;
        }
      }
      if (!matched) {
        const lastEl = document.getElementById(SECTION_IDS[SECTION_IDS.length - 1]);
        if (lastEl && mid >= lastEl.offsetTop + lastEl.offsetHeight) {
          current = SECTION_IDS[SECTION_IDS.length - 1];
        }
      }
      setActiveSection(current);
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, []);

  /* Hero → Navbar flight transition (smooth reveal of fixed navbar with matching OC SVG logo) */
  useEffect(() => {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const pairs = [
      { hero: '.hero-oc', nav: '.nav-logo' },
      { hero: '#heroBrand', nav: '.nav-brand' },
      { hero: '[data-fly-github]', nav: '.nav-right .nav-btn' },
      { hero: '[data-fly-lang]', nav: '.nav-right .lang-switcher' },
      { hero: '[data-fly-theme] .theme-btn', nav: '.nav-right .theme-btn' },
    ];
    const contactBtn = document.querySelector<HTMLElement>('[data-fly-contact]');
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const FLIGHT_MS = reduceMotion ? 1 : Math.round(700 * ANIM_SPEED_SCALE);
    let flying = false;
    let flightTimer: number | null = null;
    const placeholders: HTMLDivElement[] = [];

    const getTargets = () => {
      const all = [navbar, ...Array.from(navbar.querySelectorAll<HTMLElement>('*'))];
      const saved = all.map((el) => ({
        el,
        transform: el.style.transform,
        transition: el.style.transition,
      }));
      all.forEach((el) => {
        el.style.transform = 'none';
        el.style.transition = 'none';
      });
      void navbar.offsetHeight;
      const targets: Record<string, DOMRect> = {};
      pairs.forEach((p) => {
        const el = document.querySelector<HTMLElement>(p.nav);
        if (el) targets[p.nav] = el.getBoundingClientRect();
      });
      saved.forEach((s) => {
        s.el.style.transform = s.transform;
        s.el.style.transition = s.transition;
      });
      return targets;
    };

    const showNavInstant = () => {
      navbar.classList.add('visible');
      navbar.querySelectorAll<HTMLElement>(':scope > *').forEach((k) => {
        k.style.transition = 'none';
        k.style.visibility = 'visible';
        k.style.opacity = '1';
        k.style.transform = 'none';
      });
    };

    const fly = () => {
      if (flying) return;
      flying = true;
      const targets = getTargets();

      pairs.forEach((p) => {
        const heroEl = document.querySelector<HTMLElement>(p.hero);
        const target = targets[p.nav];
        if (!heroEl || !target || target.width === 0) return;

        heroEl.classList.remove('hero-flight-hidden');
        const hr = heroEl.getBoundingClientRect();
        if (hr.width === 0) return;
        const cs = getComputedStyle(heroEl);

        const ph = document.createElement('div');
        ph.className = 'flight-ph';
        ph.style.width = `${hr.width}px`;
        ph.style.height = `${hr.height}px`;
        ph.style.margin = cs.margin;
        ph.style.opacity = '0';
        ph.style.pointerEvents = 'none';
        ph.style.flexShrink = '0';
        heroEl.parentNode?.insertBefore(ph, heroEl);
        placeholders.push(ph);

        heroEl.style.animation = 'none';
        heroEl.style.position = 'fixed';
        heroEl.style.top = `${hr.top}px`;
        heroEl.style.left = `${hr.left}px`;
        heroEl.style.width = `${hr.width}px`;
        heroEl.style.margin = '0';
        heroEl.style.zIndex = '95';
        heroEl.style.transform = 'none';
        heroEl.style.transformOrigin = 'top left';
        heroEl.style.transition = 'none';
        heroEl.style.pointerEvents = 'none';
        heroEl.style.opacity = cs.opacity;
        void heroEl.offsetHeight;

        const scale = target.width / hr.width;
        heroEl.style.transition = `top ${FLIGHT_MS}ms cubic-bezier(0.16,1,0.3,1), left ${FLIGHT_MS}ms cubic-bezier(0.16,1,0.3,1), transform ${FLIGHT_MS}ms cubic-bezier(0.16,1,0.3,1)`;
        heroEl.style.top = `${target.top}px`;
        heroEl.style.left = `${target.left}px`;
        heroEl.style.transform = `scale(${scale})`;
      });

      if (contactBtn) {
        contactBtn.style.transition = `opacity ${0.45 * ANIM_SPEED_SCALE}s, transform ${0.45 * ANIM_SPEED_SCALE}s`;
        contactBtn.style.opacity = '0';
        contactBtn.style.transform = 'scale(0.6) translateY(-16px)';
      }

      navbar.classList.add('visible');
      navbar.querySelectorAll<HTMLElement>(':scope > *').forEach((k) => {
        k.style.visibility = 'hidden';
      });

      flightTimer = window.setTimeout(() => {
        flightTimer = null;
        pairs.forEach((p) => {
          document.querySelector(p.hero)?.classList.add('hero-flight-hidden');
        });
        showNavInstant();
      }, FLIGHT_MS + 10);
    };

    const unfly = () => {
      if (!flying) return;
      flying = false;
      if (flightTimer !== null) {
        window.clearTimeout(flightTimer);
        flightTimer = null;
      }
      pairs.forEach((p) => {
        const heroEl = document.querySelector<HTMLElement>(p.hero);
        if (!heroEl) return;
        heroEl.style.animation = '';
        heroEl.style.position = '';
        heroEl.style.top = '';
        heroEl.style.left = '';
        heroEl.style.width = '';
        heroEl.style.margin = '';
        heroEl.style.zIndex = '';
        heroEl.style.transform = '';
        heroEl.style.transformOrigin = '';
        heroEl.style.transition = '';
        heroEl.style.opacity = '';
        heroEl.style.pointerEvents = '';
        heroEl.classList.remove('hero-flight-hidden');
      });
      placeholders.forEach((ph) => ph.remove());
      placeholders.length = 0;
      if (contactBtn) {
        contactBtn.style.transition = '';
        contactBtn.style.opacity = '';
        contactBtn.style.transform = '';
      }
      navbar.querySelectorAll<HTMLElement>(':scope > *').forEach((k) => {
        k.style.visibility = '';
        k.style.transition = '';
        k.style.opacity = '';
        k.style.transform = '';
      });
      navbar.classList.remove('visible');
    };

    const onScroll = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      if (y > vh * 0.25 && !flying) fly();
      else if (y <= vh * 0.14 && flying) unfly();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    const initTimer = window.setTimeout(() => {
      if (window.scrollY > window.innerHeight * 0.25) {
        flying = true;
        pairs.forEach((p) => {
          document.querySelector(p.hero)?.classList.add('hero-flight-hidden');
        });
        showNavInstant();
      }
    }, 120);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(initTimer);
      if (flightTimer !== null) window.clearTimeout(flightTimer);
      unfly();
    };
  }, []);

  /* Reveal observer */
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* Subtle magnetic hover on hero buttons */
  useEffect(() => {
    const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduceMotion) return;
    const magnets = Array.from(document.querySelectorAll<HTMLElement>('.hero-buttons .btn'));
    const cleanups = magnets.map((el) => {
      const onMove = (e: PointerEvent) => {
        if (e.pointerType === 'touch') return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * 0.16;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.28;
        el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
      };
      const onLeave = () => {
        el.style.translate = '0px 0px';
      };
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
      return () => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
      };
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);

  const dotItems = [
    { id: 'hero', label: t.nav.home },
    { id: 'prompt', label: t.nav.prompt },
    { id: 'projects', label: t.nav.work },
    { id: 'scattered', label: t.nav.about },
    { id: 'aliases', label: t.nav.contact },
  ];

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = scrollTrackRef.current;
    if (!track) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>('section'));
    if (sections.length < 2) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const idx = Math.round(ratio * (sections.length - 1));
    const target = sections[idx];
    if (target) flipToElement(target, Math.round(1180 * ANIM_SPEED_SCALE));
  };

  return (
    <>
      <a className="skip" href="#main">
        {t.skipLink}
      </a>

      <div className="orb orb-1" aria-hidden="true" />
      <div className="orb orb-2" aria-hidden="true" />
      <div className="orb orb-3" aria-hidden="true" />
      <ContourCanvas />
      <div className="noise" aria-hidden="true" />
      <FrayTransitionCanvas ref={frayRef} />
      <div className="progress" ref={progressRef} aria-hidden="true" />

      <CustomCursor />

      <div className="custom-scroll" aria-hidden="true">
        <div
          className="custom-scroll-track"
          ref={scrollTrackRef}
          onClick={handleTrackClick}
        >
          <div className="custom-scroll-thumb" ref={scrollThumbRef} />
        </div>
      </div>

      <nav className="section-dots" aria-label={t.nav.sectionsLabel}>
        {dotItems.map((dot) => (
          <button
            key={dot.id}
            type="button"
            data-label={dot.label}
            aria-label={dot.label}
            className={activeSection === dot.id ? 'active' : undefined}
            onClick={() => scrollToId(dot.id)}
          />
        ))}
      </nav>

      <Navbar
        t={t}
        lang={lang}
        onLangChange={handleLangChange}
        themePref={themePref}
        onThemeChange={handleThemeChange}
        activeSection={activeSection}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((v) => !v)}
        onOpenCmdk={() => {
          setMenuOpen(false);
          setCmdkOpen(true);
        }}
        onNavigate={scrollToId}
      />

      <MobileMenu
        open={menuOpen}
        t={t}
        lang={lang}
        onLangChange={handleLangChange}
        onNavigate={scrollToId}
        onClose={() => setMenuOpen(false)}
      />

      <main id="main">
        <HeroSection
          t={t}
          lang={lang}
          onLangChange={handleLangChange}
          themePref={themePref}
          onThemeChange={handleThemeChange}
          onNavigate={scrollToId}
        />
        <Marquee items={t.marquee} />
        <PromptSection t={t} lang={lang} />
        <ProjectsSection t={t} />
        <ScatteredSection t={t} />
        <AliasesSection
          t={t}
          onPendingClick={() => showToast(t.toasts.comingSoon)}
        />
        <ContactFooter t={t} onBackToTop={handleBackToTop} />
      </main>

      <CommandPalette
        open={cmdkOpen}
        t={t}
        onClose={() => setCmdkOpen(false)}
        onNavigate={scrollToId}
        onCycleTheme={handleCycleTheme}
        onLangChange={handleLangChange}
        onCopyLink={handleCopyLink}
        onBackToTop={handleBackToTop}
      />

      <div className={`toast${toastVisible ? ' show' : ''}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </>
  );
}
