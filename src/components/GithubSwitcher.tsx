import React, { useEffect, useRef, useState } from 'react';
import { ChevronDownIcon, GithubIcon } from './Icons';

interface GithubSwitcherProps {
  label: string;
  authorTag: string;
  coauthorTag: string;
  ariaLabel: string;
  dataFlyAttr?: boolean;
}

const GITHUB_ACCOUNTS = [
  { handle: 'opcydu', href: 'https://github.com/opcydu', role: 'author' as const },
  { handle: 'vl4dlm4o', href: 'https://github.com/vl4dlm4o', role: 'coauthor' as const },
];

export const GithubSwitcher: React.FC<GithubSwitcherProps> = ({
  label,
  authorTag,
  coauthorTag,
  ariaLabel,
  dataFlyAttr,
}) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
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
      className={`gh-switcher${open ? ' is-open' : ''}`}
      ref={rootRef}
      {...(dataFlyAttr ? { 'data-fly-github': '' } : {})}
    >
      <button
        type="button"
        className="btn gh-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
      >
        <GithubIcon />
        <span>{label}</span>
        <ChevronDownIcon className="lang-chevron" />
      </button>
      <div className="gh-menu" role="menu">
        {GITHUB_ACCOUNTS.map((acc) => (
          <a
            key={acc.handle}
            href={acc.href}
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            onClick={() => setOpen(false)}
          >
            <span className="gh-opt-handle">{acc.handle}</span>
            <span className="gh-opt-role">
              {acc.role === 'author' ? authorTag : coauthorTag}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
};
