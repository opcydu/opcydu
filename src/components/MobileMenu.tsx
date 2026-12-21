import React from 'react';
import { LANG_META, SUPPORTED_LANGS, type Lang, type LocaleDictionary } from '../data/i18n';

interface MobileMenuProps {
  open: boolean;
  t: LocaleDictionary;
  lang: Lang;
  onLangChange: (next: Lang) => void;
  onNavigate: (id: string) => void;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  open,
  t,
  lang,
  onLangChange,
  onNavigate,
  onClose,
}) => {
  const links = [
    { id: 'hero', num: '01', label: t.nav.home, delay: '0ms' },
    { id: 'prompt', num: '02', label: t.nav.prompt, delay: '60ms' },
    { id: 'projects', num: '03', label: t.nav.work, delay: '120ms' },
    { id: 'scattered', num: '04', label: t.nav.about, delay: '180ms' },
    { id: 'aliases', num: '05', label: t.nav.contact, delay: '240ms' },
  ];

  const year = new Date().getFullYear();

  return (
    <div className="mobile-menu" id="mobileMenu" hidden={!open}>
      <div className="mm-links">
        {links.map((item) => (
          <a
            key={item.id}
            className="mm-link"
            href={`#${item.id}`}
            style={{ animationDelay: item.delay }}
            onClick={(e) => {
              e.preventDefault();
              onClose();
              onNavigate(item.id);
            }}
          >
            <span className="mm-num">{item.num}</span> {item.label}
          </a>
        ))}
      </div>

      <div className="mm-lang-row" role="group" aria-label={t.nav.changeLang}>
        {SUPPORTED_LANGS.map((code) => (
          <button
            key={code}
            type="button"
            className={`mm-lang-btn${lang === code ? ' active' : ''}`}
            aria-pressed={lang === code}
            onClick={() => onLangChange(code)}
          >
            {LANG_META[code].code}
          </button>
        ))}
      </div>

      <div className="mm-foot">
        <span>opcydu © {year}</span>
        <span>{t.footer.fromPoland}</span>
      </div>
    </div>
  );
};
