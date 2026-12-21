import React, { useState } from 'react';
import type { LocaleDictionary } from '../data/i18n';

interface AliasesSectionProps {
  t: LocaleDictionary;
  onPendingClick: () => void;
}

const ALIAS_STATES = [
  { key: 'opcydu', cls: 'alias-final', label: 'opcydu' },
  { key: 'ternikat13', cls: 'alias-final color-yellow', label: 'ternikat13' },
  { key: 'TERNIKAT', cls: 'alias-final color-purple', label: 'TERNIKAT' },
  { key: 'Ternone', cls: 'alias-final color-green', label: 'Ternone' },
];

export const AliasesSection: React.FC<AliasesSectionProps> = ({ t, onPendingClick }) => {
  const [idx, setIdx] = useState(0);
  const current = ALIAS_STATES[idx];

  const cycle = () => {
    setIdx((prev) => (prev + 1) % ALIAS_STATES.length);
  };

  return (
    <section className="aliases-section" id="aliases" aria-label={t.aliases.sectionLabel}>
      <div className="aliases-title" data-reveal>
        // {t.aliases.sectionLabel}
      </div>
      <div className="aliases-stack">
        <div className="alias alias-1">ternikat13</div>
        <div className="alias alias-2">TERNIKAT</div>
        <div className="alias alias-3">Ternone</div>
      </div>

      <button
        type="button"
        className={current.cls}
        id="aliasFinal"
        aria-label={current.label}
        onMouseEnter={cycle}
        onFocus={cycle}
        onClick={cycle}
      >
        <span className="alias-text">
          {current.key === 'opcydu' ? (
            <>
              <span className="o">o</span>
              <span className="c">pcydu</span>
            </>
          ) : (
            current.label
          )}
        </span>
      </button>

      <div className="socials-grid">
        <a
          href="https://github.com/opcydu"
          target="_blank"
          rel="noopener noreferrer"
          className="social-btn"
        >
          <span className="dot" />
          GitHub (opcydu)
        </a>
        <a
          href="https://github.com/vl4dlm4o"
          target="_blank"
          rel="noopener noreferrer"
          className="social-btn"
        >
          <span className="dot" />
          GitHub (vl4dlm4o)
        </a>
        <a
          href="https://t.me/opcydu"
          target="_blank"
          rel="noopener noreferrer"
          className="social-btn"
        >
          <span className="dot" />
          Telegram
        </a>
        <a
          href="https://x.com/opcydu"
          target="_blank"
          rel="noopener noreferrer"
          className="social-btn"
        >
          <span className="dot" />X
        </a>
        {['Discord', 'YouTube', 'Spotify', 'Steam'].map((name) => (
          <button
            key={name}
            type="button"
            className="social-btn social-btn--pending"
            title={t.aliases.comingSoon}
            onClick={onPendingClick}
          >
            <span className="dot" />
            {name}
          </button>
        ))}
      </div>
    </section>
  );
};
