import React, { useEffect, useRef, useState } from 'react';
import { AutoIcon, MoonIcon, SunIcon } from './Icons';

export type ThemePref = 'light' | 'dark' | 'system';

interface ThemeSwitcherProps {
  pref: ThemePref;
  onChange: (next: ThemePref) => void;
  labels: {
    trigger: string;
    light: string;
    dark: string;
    system: string;
  };
  dataFlyAttr?: boolean;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  pref,
  onChange,
  labels,
  dataFlyAttr,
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

  const options: { value: ThemePref; label: string }[] = [
    { value: 'light', label: labels.light },
    { value: 'dark', label: labels.dark },
    { value: 'system', label: labels.system },
  ];

  return (
    <div
      className={`theme${open ? ' is-open' : ''}`}
      ref={rootRef}
      data-theme-switcher
      data-fly-theme={dataFlyAttr ? '' : undefined}
    >
      <button
        ref={triggerRef}
        className="theme-btn"
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={labels.trigger}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen((v) => !v);
        }}
      >
        <SunIcon />
        <MoonIcon />
        <AutoIcon />
      </button>
      <div className="theme-menu" role="menu" aria-label={labels.trigger}>
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            role="menuitemradio"
            data-theme-value={opt.value}
            aria-checked={pref === opt.value}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onChange(opt.value);
              setOpen(false);
              triggerRef.current?.focus();
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
};
