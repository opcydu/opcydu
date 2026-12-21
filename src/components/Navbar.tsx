import React from 'react';
import type { Lang, LocaleDictionary } from '../data/i18n';
import { GithubIcon, SearchIcon } from './Icons';
import { LangSwitcher } from './LangSwitcher';
import { OCLogo } from './OCLogo';
import { ThemeSwitcher, type ThemePref } from './ThemeSwitcher';

interface NavbarProps {
  t: LocaleDictionary;
  lang: Lang;
  onLangChange: (next: Lang) => void;
  themePref: ThemePref;
  onThemeChange: (next: ThemePref) => void;
  activeSection: string;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onOpenCmdk: () => void;
  onNavigate: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  t,
  lang,
  onLangChange,
  themePref,
  onThemeChange,
  activeSection,
  menuOpen,
  onToggleMenu,
  onOpenCmdk,
  onNavigate,
}) => {
  const links = [
    { id: 'hero', label: t.nav.home },
    { id: 'prompt', label: t.nav.prompt },
    { id: 'projects', label: t.nav.work },
    { id: 'scattered', label: t.nav.about },
    { id: 'aliases', label: t.nav.contact },
  ];

  return (
    <nav className="navbar" id="navbar" aria-label={t.nav.primaryLabel}>
      <a
        href="#hero"
        className="nav-logo"
        aria-label={`opcydu — ${t.nav.home}`}
        onClick={(e) => {
          e.preventDefault();
          onNavigate('hero');
        }}
      >
        <OCLogo variant="nav" className="nav-logo-svg" />
      </a>
      <a
        href="#hero"
        className="nav-brand"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('hero');
        }}
      >
        <span className="o">o</span>
        <span className="c">pcydu</span>
      </a>
      <div className="nav-links">
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            data-nav={link.id}
            className={activeSection === link.id ? 'active' : undefined}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(link.id);
            }}
          >
            {link.label}
          </a>
        ))}
      </div>
      <div className="nav-right">
        <button
          className="nav-cmd"
          id="cmdkOpen"
          type="button"
          aria-label={t.nav.openPalette}
          onClick={onOpenCmdk}
        >
          <SearchIcon />
          <kbd>⌘K</kbd>
        </button>
        <a
          href="https://github.com/opcydu"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-btn"
        >
          <GithubIcon />
          <span className="nav-btn-label">GitHub</span>
        </a>
        <LangSwitcher
          lang={lang}
          onChange={onLangChange}
          ariaLabel={t.nav.changeLang}
          compact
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
        />
        <button
          className={`nav-burger${menuOpen ? ' open' : ''}`}
          id="burger"
          type="button"
          aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
          aria-controls="mobileMenu"
          aria-expanded={menuOpen}
          onClick={onToggleMenu}
        >
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
};
