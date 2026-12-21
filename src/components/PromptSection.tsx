import React, { useEffect, useRef, useState } from 'react';
import type { Lang, LocaleDictionary } from '../data/i18n';

interface PromptSectionProps {
  t: LocaleDictionary;
  lang: Lang;
}

export const PromptSection: React.FC<PromptSectionProps> = ({ t, lang }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const [showArrow, setShowArrow] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);

  const { fullText, typoWord, responses } = t.prompt;
  const typoIdx = fullText.indexOf(typoWord);
  const typoEnd = typoIdx + typoWord.length;

  useEffect(() => {
    const checkAndStart = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const visTop = Math.max(0, rect.top);
      const visBot = Math.min(vh, rect.bottom);
      const ratio = rect.height > 0 ? Math.max(0, visBot - visTop) / rect.height : 0;
      if (ratio > 0.25) {
        setHasStarted(true);
      }
    };

    window.addEventListener('scroll', checkAndStart, { passive: true });
    window.addEventListener('resize', checkAndStart);
    const initTimer = window.setTimeout(checkAndStart, 350);

    return () => {
      window.removeEventListener('scroll', checkAndStart);
      window.removeEventListener('resize', checkAndStart);
      window.clearTimeout(initTimer);
    };
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const timeouts: number[] = [];

    if (reduceMotion) {
      setCharCount(fullText.length);
      setShowArrow(true);
      setVisibleLines(responses.length);
      return;
    }

    setCharCount(0);
    setShowArrow(false);
    setVisibleLines(0);

    let current = 0;
    const interval = window.setInterval(() => {
      current++;
      if (current <= fullText.length) {
        setCharCount(current);
      } else {
        window.clearInterval(interval);
        const arrowTimer = window.setTimeout(() => {
          setShowArrow(true);
          responses.forEach((_, idx) => {
            const lineTimer = window.setTimeout(() => {
              setVisibleLines(idx + 1);
            }, idx * 360);
            timeouts.push(lineTimer);
          });
        }, 420);
        timeouts.push(arrowTimer);
      }
    }, 66);

    return () => {
      window.clearInterval(interval);
      timeouts.forEach((id) => window.clearTimeout(id));
    };
  }, [hasStarted, lang, fullText, responses.length]);

  const cut = Math.min(charCount, fullText.length);
  const progressPct = Math.round((visibleLines / responses.length) * 100);

  return (
    <section
      className="prompt-section"
      id="prompt"
      ref={sectionRef}
      aria-label={t.prompt.sectionLabel}
    >
      <div className="prompt-label">// {t.prompt.sectionLabel}</div>
      <div className="prompt-text" id="promptText">
        {cut === 0 ? (
          <span className="cursor" aria-hidden="true" />
        ) : (
          <>
            <span>
              {typoIdx >= 0 && cut > typoIdx ? (
                <>
                  {fullText.slice(0, typoIdx)}
                  <span className="typo visible">
                    {fullText.slice(typoIdx, Math.min(cut, typoEnd))}
                  </span>
                  {cut > typoEnd ? fullText.slice(typoEnd, cut) : null}
                </>
              ) : (
                fullText.slice(0, cut)
              )}
            </span>
            <span className="cursor" aria-hidden="true" />
          </>
        )}
      </div>

      <div className={`prompt-arrow${showArrow ? ' visible' : ''}`} id="promptArrow">
        {t.prompt.arrowLabel}
      </div>

      <div className="response-list" id="responseList">
        {responses.map((line, idx) => (
          <div
            key={`${lang}-${idx}`}
            className={`response-line${idx < visibleLines ? ' visible' : ''}`}
          >
            <span className="num">{String(idx + 1).padStart(2, '0')}</span>
            <span className="text">{line}</span>
          </div>
        ))}
      </div>

      <div className={`prompt-progress${showArrow ? ' visible' : ''}`}>
        <div className="prompt-progress-fill" style={{ width: `${progressPct}%` }} />
      </div>
    </section>
  );
};
