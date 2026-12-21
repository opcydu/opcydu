import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { Lang, LocaleDictionary } from '../data/i18n';
import { SearchIcon } from './Icons';

interface CommandPaletteProps {
  open: boolean;
  t: LocaleDictionary;
  onClose: () => void;
  onNavigate: (id: string) => void;
  onCycleTheme: () => void;
  onLangChange: (next: Lang) => void;
  onCopyLink: () => void;
  onBackToTop: () => void;
}

interface CommandItem {
  label: string;
  hint: string;
  icon: string;
  keywords: string;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  t,
  onClose,
  onNavigate,
  onCycleTheme,
  onLangChange,
  onCopyLink,
  onBackToTop,
}) => {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const commands = useMemo<CommandItem[]>(
    () => [
      {
        label: t.cmdk.commands.goHome,
        hint: t.cmdk.hints.section,
        icon: '⌂',
        keywords: 'home hero start top главная',
        run: () => onNavigate('hero'),
      },
      {
        label: t.cmdk.commands.goFacts,
        hint: t.cmdk.hints.section,
        icon: '⌘',
        keywords: 'prompt roadmap path промпт путь',
        run: () => onNavigate('prompt'),
      },
      {
        label: t.cmdk.commands.goWork,
        hint: t.cmdk.hints.section,
        icon: '▦',
        keywords: 'work projects portfolio brain draft проекты projekty',
        run: () => onNavigate('projects'),
      },
      {
        label: t.cmdk.commands.goAbout,
        hint: t.cmdk.hints.section,
        icon: '✦',
        keywords: 'about bio facts scattered poland обо мне факты fakty',
        run: () => onNavigate('scattered'),
      },
      {
        label: t.cmdk.commands.goContact,
        hint: t.cmdk.hints.section,
        icon: '✉',
        keywords: 'contact aliases socials контакты kontakt',
        run: () => onNavigate('aliases'),
      },
      {
        label: t.cmdk.commands.langPL,
        hint: t.cmdk.hints.language,
        icon: 'PL',
        keywords: 'polish polski pl język language язык',
        run: () => onLangChange('pl'),
      },
      {
        label: t.cmdk.commands.langRU,
        hint: t.cmdk.hints.language,
        icon: 'RU',
        keywords: 'russian русский ru język language язык',
        run: () => onLangChange('ru'),
      },
      {
        label: t.cmdk.commands.langUKR,
        hint: t.cmdk.hints.language,
        icon: 'UK',
        keywords: 'ukrainian українська ukr uk ua мова язык',
        run: () => onLangChange('ukr'),
      },
      {
        label: t.cmdk.commands.langENG,
        hint: t.cmdk.hints.language,
        icon: 'EN',
        keywords: 'english eng en język language язык',
        run: () => onLangChange('eng'),
      },
      {
        label: t.cmdk.commands.cycleTheme,
        hint: t.cmdk.hints.appearance,
        icon: '◐',
        keywords: 'theme dark light system тема motyw',
        run: onCycleTheme,
      },
      {
        label: t.cmdk.commands.openGithub,
        hint: t.cmdk.hints.external,
        icon: '↗',
        keywords: 'github code source',
        run: () => window.open('https://github.com/opcydu', '_blank', 'noopener,noreferrer'),
      },
      {
        label: t.cmdk.commands.openTelegram,
        hint: t.cmdk.hints.external,
        icon: '↗',
        keywords: 'telegram message chat',
        run: () => window.open('https://t.me/opcydu', '_blank', 'noopener,noreferrer'),
      },
      {
        label: t.cmdk.commands.copyLink,
        hint: t.cmdk.hints.action,
        icon: '⧉',
        keywords: 'copy share url link',
        run: onCopyLink,
      },
      {
        label: t.cmdk.commands.backToTop,
        hint: t.cmdk.hints.action,
        icon: '↑',
        keywords: 'top scroll up',
        run: onBackToTop,
      },
    ],
    [t, onNavigate, onLangChange, onCycleTheme, onCopyLink, onBackToTop]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.label} ${c.keywords}`.toLowerCase().includes(q));
  }, [commands, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => Math.min(i + 1, Math.max(0, filtered.length - 1)));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const item = filtered[activeIdx];
        if (item) {
          onClose();
          window.setTimeout(() => item.run(), 50);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIdx, onClose]);

  useEffect(() => {
    if (!open || !listRef.current) return;
    const el = listRef.current.children[activeIdx] as HTMLElement | undefined;
    el?.scrollIntoView?.({ block: 'nearest' });
  }, [activeIdx, open]);

  if (!open) return null;

  return (
    <div className="cmdk" id="cmdk">
      <div className="cmdk-backdrop" onClick={onClose} />
      <div className="cmdk-panel" role="dialog" aria-modal="true" aria-label={t.nav.openPalette}>
        <div className="cmdk-input-row">
          <SearchIcon />
          <input
            ref={inputRef}
            id="cmdkInput"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.cmdk.placeholder}
            autoComplete="off"
            spellCheck={false}
            aria-label={t.cmdk.placeholder}
          />
          <kbd>esc</kbd>
        </div>
        <ul className="cmdk-list" id="cmdkList" role="listbox" ref={listRef}>
          {filtered.length === 0 ? (
            <li className="cmdk-empty">{t.cmdk.empty}</li>
          ) : (
            filtered.map((cmd, idx) => (
              <li
                key={cmd.label}
                className={`cmdk-item${idx === activeIdx ? ' active' : ''}`}
                role="option"
                aria-selected={idx === activeIdx}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => {
                  onClose();
                  window.setTimeout(() => cmd.run(), 50);
                }}
              >
                <span className="ci-icon">{cmd.icon}</span>
                <span className="ci-label">{cmd.label}</span>
                <span className="ci-hint">{cmd.hint}</span>
              </li>
            ))
          )}
        </ul>
        <div className="cmdk-foot">
          <span>{t.cmdk.navHint}</span>
          <span>{t.cmdk.selectHint}</span>
          <span>{t.cmdk.closeHint}</span>
        </div>
      </div>
    </div>
  );
};
