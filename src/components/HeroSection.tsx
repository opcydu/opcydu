import React, { useEffect, useRef, useState } from 'react';
import type { Lang, LocaleDictionary } from '../data/i18n';
import { GithubIcon, MailIcon } from './Icons';
import { LangSwitcher } from './LangSwitcher';
import { OCLogo } from './OCLogo';
import { ThemeSwitcher, type ThemePref } from './ThemeSwitcher';

interface HeroSectionProps {
  t: LocaleDictionary;
  lang: Lang;
  onLangChange: (next: Lang) => void;
  themePref: ThemePref;
  onThemeChange: (next: ThemePref) => void;
  onNavigate: (id: string) => void;
}

const BUILD_TAGS = ['Landing Pages', 'Web Apps', 'Portfolios', 'E-commerce', 'Dashboards'];

export const HeroSection: React.FC<HeroSectionProps> = ({
  t,
  lang,
  onLangChange,
  themePref,
  onThemeChange,
  onNavigate,
}) => {
  const [word, setWord] = useState<string>('opcydu');
  const [glitching, setGlitching] = useState(false);
  const [hovered, setHovered] = useState(false);
  const timerRef = useRef<number | null>(null);
  const burstRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      if (burstRef.current !== null) window.clearTimeout(burstRef.current);
    };
  }, []);

  const triggerGlitchBurst = () => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    if (burstRef.current !== null) window.clearTimeout(burstRef.current);

    setGlitching(true);
    const chars = 'opcydu01#$%/_';
    const target = 'opcydu';
    let frame = 0;
    const max = 14;

    timerRef.current = window.setInterval(() => {
      frame++;
      let out = '';
      for (let i = 0; i < target.length; i++) {
        if (frame >= max - i * 1.4) {
          out += target[i];
        } else if (Math.random() < 0.45) {
          out += chars.charAt(Math.floor(Math.random() * chars.length));
        } else {
          out += target[i];
        }
      }
      setWord(out);
      if (frame >= max && timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
        setWord(target);
      }
    }, 62);

    burstRef.current = window.setTimeout(() => {
      setGlitching(false);
      burstRef.current = null;
    }, 950);
  };

  return (
    <section className="hero" id="hero">
      <div className="hero-status">
        <span className="pulse" aria-hidden="true" />
        <span>{t.hero.statusLeft}</span>
        <span className="sep" aria-hidden="true">
          /
        </span>
        <span>{t.hero.statusRight}</span>
      </div>

      <div className="hero-oc" aria-hidden="true">
        <OCLogo variant="hero" />
      </div>

      <div
        className={`hero-brand${hovered || glitching ? ' is-glitching' : ''}`}
        id="heroBrand"
        onMouseEnter={() => {
          setHovered(true);
          triggerGlitchBurst();
        }}
        onMouseLeave={() => setHovered(false)}
        onClick={(e) => {
          e.stopPropagation();
          triggerGlitchBurst();
        }}
      >
        <span className="glitch-word" data-text={word}>
          <span className="o">{word[0]}</span>
          <span className="c">{word.slice(1)}</span>
        </span>
      </div>

      <p className="hero-desc">
        <strong>
          <span className="word-o">o</span>
          <span className="word-c">pcydu</span>
        </strong>{' '}
        {t.hero.descPrefix} <strong className="word-o">{t.hero.descFast}</strong> {t.hero.descAnd}{' '}
        <strong className="word-c">{t.hero.descBetter}</strong>
        {t.hero.descSuffix}
      </p>

      <div className="hero-buttons">
        <a
          href="#aliases"
          className="btn btn-primary"
          data-fly-contact
          onClick={(e) => {
            e.preventDefault();
            onNavigate('aliases');
          }}
        >
          <MailIcon />
          {t.hero.contactBtn}
        </a>
        <a
          href="https://github.com/opcydu"
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
          data-fly-github
        >
          <GithubIcon />
          {t.hero.githubBtn}
        </a>
        <LangSwitcher
          lang={lang}
          onChange={onLangChange}
          ariaLabel={t.nav.changeLang}
          dataFlyAttr
        />
        <ThemeSwitcher
          pref={themePref}
          onChange={onThemeChange}
          labels={{
            trigger: t.nav.changeTheme,
            light: t.theme.light,
            dark: t.theme.dark,
            system: t.theme.system,
          }}
          dataFlyAttr
        />
      </div>

      <div className="hero-build">
        <div className="hero-build-title">{t.hero.buildTitle}</div>
        <div className="hero-build-tags">
          {BUILD_TAGS.map((tag) => (
            <span key={tag} className="build-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="scroll-hint" aria-hidden="true">
        {t.hero.scrollHint}
      </div>
    </section>
  );
};
