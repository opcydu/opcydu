import { useEffect } from 'react';
import { ANIM_SPEED_SCALE } from '../utils/scrollPhysics';

/**
 * uniform: keep proportions (logo, wordmark).
 * otherwise the clone morphs into the exact box of the navbar control.
 */
const PAIRS = [
  { hero: '.hero-oc svg', nav: '.nav-logo-svg', uniform: true },
  { hero: '#heroBrand', nav: '.nav-brand', uniform: true },
  { hero: '[data-fly-github] .gh-trigger', nav: '.nav-right .nav-btn', uniform: false },
  { hero: '[data-fly-lang] .lang-btn', nav: '.nav-right .lang-btn', uniform: false },
  { hero: '[data-fly-theme] .theme-btn', nav: '.nav-right .theme-btn', uniform: false },
];

/** Start almost immediately, while the hero elements are still in place. */
const FLY_AT = 0.06;
const UNFLY_AT = 0.03;
const EASING = 'cubic-bezier(0.65, 0, 0.25, 1)';

/**
 * Hero → Navbar flight.
 * The flying items are clones in a layer on <body>: the hero section is
 * transformed during page flips, which would break `position: fixed` inside it.
 */
export function useHeroNavFlight() {
  useEffect(() => {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const duration = Math.round(700 * ANIM_SPEED_SCALE);
    let flying = false;
    let layer: HTMLDivElement | null = null;
    let timer: number | null = null;
    let hidden: HTMLElement[] = [];
    let landing: HTMLElement[] = [];

    const find = (selector: string) => document.querySelector<HTMLElement>(selector);

    /** Final viewport boxes of the navbar controls, ignoring their entry transforms. */
    const measureTargets = () => {
      const els = [navbar, ...Array.from(navbar.querySelectorAll<HTMLElement>('*'))];
      const saved = els.map((el) => [el.style.transform, el.style.transition]);
      els.forEach((el) => {
        el.style.transition = 'none';
        el.style.transform = 'none';
      });
      const rects = PAIRS.map((p) => find(p.nav)?.getBoundingClientRect());
      els.forEach((el, i) => {
        el.style.transform = saved[i][0];
      });
      void navbar.offsetHeight;
      els.forEach((el, i) => {
        el.style.transition = saved[i][1];
      });
      return rects;
    };

    const makeClone = (source: Element, rect: DOMRect) => {
      // offsetWidth is not available on SVG elements
      const width = source instanceof HTMLElement ? source.offsetWidth : rect.width;
      const height = source instanceof HTMLElement ? source.offsetHeight : rect.height;
      const clone = source.cloneNode(true) as HTMLElement | SVGElement;

      clone.removeAttribute('id');
      // Entry animations would restart on a clone, so freeze the final state
      [clone, ...Array.from(clone.querySelectorAll<HTMLElement>('*'))].forEach((el) => {
        el.style.animation = 'none';
        el.style.transition = 'none';
      });
      clone.querySelectorAll<SVGElement>('.oc-o, .oc-c').forEach((el) => {
        el.style.strokeDashoffset = '0';
      });
      Object.assign(clone.style, {
        position: 'absolute',
        left: `${rect.left + (rect.width - width) / 2}px`,
        top: `${rect.top + (rect.height - height) / 2}px`,
        width: `${width}px`,
        height: `${height}px`,
        margin: '0',
        opacity: '1',
        translate: 'none',
        transformOrigin: 'center',
      });
      return { clone, width, height };
    };

    const hide = (el: HTMLElement) => {
      // inline style survives React re-rendering className;
      // .btn has `transition: all`, which would delay the visibility switch
      el.style.transition = 'none';
      el.style.visibility = 'hidden';
      hidden.push(el);
    };

    const land = () => {
      timer = null;
      layer?.remove();
      layer = null;
      landing.forEach((el) => {
        el.getAnimations?.().forEach((a) => a.cancel());
        el.style.opacity = '';
      });
    };

    const fly = (instant: boolean) => {
      flying = true;
      const contact = find('[data-fly-contact]');

      if (instant) {
        PAIRS.forEach((p) => {
          const el = find(p.hero);
          if (el) hide(el);
        });
        if (contact) hide(contact);
        navbar.classList.add('visible');
        return;
      }

      const targets = measureTargets();
      layer = document.createElement('div');
      layer.setAttribute('aria-hidden', 'true');
      layer.inert = true;
      layer.style.cssText = 'position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:95';
      document.body.appendChild(layer);

      PAIRS.forEach((p, i) => {
        const source = document.querySelector(p.hero);
        const navEl = find(p.nav);
        const to = targets[i];
        if (!source || !navEl || !to || to.width === 0) return;
        const from = source.getBoundingClientRect();
        if (from.width === 0) return;

        const { clone, width, height } = makeClone(source, from);
        layer!.appendChild(clone);
        hide(source as HTMLElement);

        const dx = to.left + to.width / 2 - (from.left + from.width / 2);
        const dy = to.top + to.height / 2 - (from.top + from.height / 2);
        const sx = to.width / width;
        const sy = p.uniform ? sx : to.height / height;

        clone.animate(
          [
            { transform: `translate(0px, 0px) scale(${from.width / width}, ${from.height / height})` },
            { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` },
          ],
          { duration, easing: EASING, fill: 'both' }
        );
        // Cross-fade into the real control on arrival
        clone.animate([{ opacity: 1 }, { opacity: 1, offset: 0.75 }, { opacity: 0 }], {
          duration,
          fill: 'forwards',
        });
        navEl.style.opacity = '0';
        navEl.animate([{ opacity: 0 }, { opacity: 0, offset: 0.75 }, { opacity: 1 }], {
          duration,
          fill: 'forwards',
        });
        landing.push(navEl);
      });

      if (contact) {
        contact.style.transition = 'opacity 0.45s, transform 0.45s';
        contact.style.opacity = '0';
        contact.style.transform = 'scale(0.6) translateY(-16px)';
        contact.style.pointerEvents = 'none';
      }

      navbar.classList.add('visible');
      timer = window.setTimeout(land, duration);
    };

    const unfly = () => {
      flying = false;
      if (timer !== null) window.clearTimeout(timer);
      land();
      landing = [];
      hidden.forEach((el) => {
        el.style.visibility = '';
        void el.offsetWidth;
        el.style.transition = '';
      });
      hidden = [];
      const contact = find('[data-fly-contact]');
      if (contact) {
        contact.style.opacity = '';
        contact.style.transform = '';
        contact.style.pointerEvents = '';
        contact.style.transition = '';
      }
      navbar.classList.remove('visible');
    };

    const update = (instant: boolean) => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (!flying && y > vh * FLY_AT) fly(instant || Boolean(reduceMotion));
      else if (flying && y <= vh * UNFLY_AT) unfly();
    };

    const onScroll = () => update(false);
    window.addEventListener('scroll', onScroll, { passive: true });
    // Page reloaded further down: show the navbar without a flight
    const initTimer = window.setTimeout(() => update(true), 120);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(initTimer);
      unfly();
    };
  }, []);
}
