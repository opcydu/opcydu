import React, { useEffect, useRef, useState } from 'react';
import { LANG_META, SUPPORTED_LANGS, type Lang } from '../data/i18n';
import { ChevronDownIcon, GlobeIcon } from './Icons';

interface LangSwitcherProps {
  lang: Lang;
  onChange: (next: Lang) => void;
  ariaLabel: string;
  compact?: boolean;
  dataFlyAttr?: boolean;
}

export const LangSwitcher: React.FC<LangSwitcherProps> = ({
  lang,
  onChange,
  ariaLabel,
  compact = false,
  dataFlyAttr = false,
}) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (rootRef.current && e.target instanceof Node && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div
      className={`lang-switcher${open ? ' is-open' : ''}${compact ? ' is-compact' : ''}`}
      ref={rootRef}
      data-fly-lang={dataFlyAttr ? '' : undefined}
    >
      <button
        ref={triggerRef}
        className="lang-btn"
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`${ariaLabel} (${LANG_META[lang].code})`}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen((v) => !v);
        }}
      >
        <GlobeIcon className="lang-globe" />
        <span className="lang-code">{LANG_META[lang].code}</span>
        <ChevronDownIcon className="lang-chevron" />
      </button>
      <div className="lang-menu" role="menu" aria-label={ariaLabel}>
        {SUPPORTED_LANGS.map((code) => (
          <button
            key={code}
            type="button"
            role="menuitemradio"
            data-lang-value={code}
            aria-checked={lang === code}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onChange(code);
              setOpen(false);
              triggerRef.current?.focus();
            }}
          >
            <span className="lang-opt-code">{LANG_META[code].code}</span>
            <span className="lang-opt-name">{LANG_META[code].label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
