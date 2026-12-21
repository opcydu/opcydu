import React, { useEffect, useRef, useState } from 'react';
import type { LocaleDictionary } from '../data/i18n';
import { ChevronDownIcon } from './Icons';

interface ScatteredSectionProps {
  t: LocaleDictionary;
}

export const ScatteredSection: React.FC<ScatteredSectionProps> = ({ t }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const [faqPinned, setFaqPinned] = useState(false);
  const [faqHovered, setFaqHovered] = useState(false);
  const [faqDismissed, setFaqDismissed] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const faqOpen = faqPinned || (faqHovered && !faqDismissed);

  const toggleFaq = () => {
    if (faqOpen) {
      setFaqPinned(false);
      setFaqDismissed(true);
    } else {
      setFaqPinned(true);
      setFaqDismissed(false);
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const map = mapRef.current;
    const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let io: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setRevealed(true);
            map?.classList.add('visible');
            io?.disconnect();
          }
        },
        { threshold: 0.05, rootMargin: '0px 0px 0px 0px' }
      );
      io.observe(section);
    } else {
      setRevealed(true);
      map?.classList.add('visible');
    }

    if (!finePointer || reduceMotion) {
      return () => {
        io?.disconnect();
      };
    }

    let raf = 0;
    let px = 0;
    let py = 0;
    const onMove = (e: PointerEvent) => {
      const items = section.querySelectorAll<HTMLElement>('.scatter-item');
      const rect = section.getBoundingClientRect();
      px = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      py = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        items.forEach((item) => {
          if (!item.classList.contains('visible')) return;
          if (item.classList.contains('sc-9') && (item.classList.contains('is-open') || item.matches(':hover, :focus-visible'))) {
            item.style.transform = '';
            return;
          }
          const depth = parseFloat(item.getAttribute('data-depth') || '0.4');
          const rot = item.getAttribute('data-rot') || '0deg';
          const tx = -px * depth * 14;
          const ty = -py * depth * 10;
          if (item.classList.contains('sc-5')) {
            item.style.transform = `translate(-50%, -50%) translate(${tx}px, ${ty}px) rotate(-1deg)`;
          } else {
            item.style.transform = `translate(${tx}px, ${ty}px) rotate(${rot})`;
          }
        });
        if (map) {
          map.style.transform = `translate(${(px * -10).toFixed(1)}px, ${(py * -8).toFixed(1)}px)`;
        }
        raf = 0;
      });
    };

    const onLeave = () => {
      section.querySelectorAll<HTMLElement>('.scatter-item').forEach((item) => {
        item.style.transform = '';
      });
      if (map) map.style.transform = '';
    };

    section.addEventListener('pointermove', onMove);
    section.addEventListener('pointerleave', onLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io?.disconnect();
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const vis = revealed ? ' visible' : '';

  return (
    <section
      className="scattered-section"
      id="scattered"
      ref={sectionRef}
      aria-label={t.nav.facts}
    >
      <div className="scatter-wrap">
        <div className={`pl-map${vis}`} ref={mapRef} aria-hidden="true">
          <svg viewBox="0 0 800 760" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id="plStroke" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" style={{ stopColor: 'var(--accent-o)' }} />
                <stop offset="55%" style={{ stopColor: 'var(--accent-c)' }} />
                <stop offset="100%" style={{ stopColor: 'var(--accent-3)' }} />
              </linearGradient>
            </defs>
            <line className="pl-grid" x1="100" y1="355" x2="700" y2="355" />
            <line className="pl-grid" x1="520" y1="60" x2="520" y2="720" />
            <path
              className="pl-outline"
              pathLength={1}
              d="M 115 177 Q 190 145 235 118.5 Q 280 92 325 86.5 Q 370 81 403 100 Q 436 119 463 127 Q 490 135 556 129.5 Q 622 124 646 140 Q 670 156 682 166.5 Q 694 177 694 214.5 Q 694 252 685 284 Q 676 316 685 342.5 Q 694 369 682 396 Q 670 423 685 460 Q 700 497 688 524 Q 676 551 649 567 Q 622 583 619 609.5 Q 616 636 625 662.5 Q 634 689 607 684 Q 580 679 562 668 Q 544 657 529 662.5 Q 514 668 490 673.5 Q 466 679 457 679 Q 448 679 439 668 Q 430 657 412 652 Q 394 647 385 636 Q 376 625 364 614.5 Q 352 604 340 593.5 Q 328 583 322 572.5 Q 316 562 307 556.5 Q 298 551 286 551 Q 274 551 265 540.5 Q 256 530 247 524.5 Q 238 519 226 513.5 Q 214 508 202 502.5 Q 190 497 175 492 Q 160 487 154 492 Q 148 497 145 492 Q 142 487 142 471 Q 142 455 139 433.5 Q 136 412 136 390.5 Q 136 369 133 348 Q 130 327 133 311 Q 136 295 130 284 Q 124 273 121 257 Q 118 241 115 225 Q 112 209 113.5 193 Z"
            />
            <g className="pl-cities">
              <circle className="is-capital" cx="520" cy="355" r="4.8" />
              <text x="530" y="359">
                Warszawa
              </text>

              <circle cx="304" cy="130" r="2.3" />
              <text x="296" y="133" textAnchor="end">
                Słupsk
              </text>

              <circle cx="234" cy="162" r="2.4" />
              <text x="226" y="165" textAnchor="end">
                Koszalin
              </text>

              <circle cx="379" cy="129" r="3.6" />
              <text x="389" y="133">
                Gdańsk
              </text>

              <circle cx="434" cy="152" r="2.4" />
              <text x="442" y="155">
                Elbląg
              </text>

              <circle cx="496" cy="192" r="3" />
              <text x="506" y="196">
                Olsztyn
              </text>

              <circle cx="628" cy="174" r="2.3" />
              <text x="620" y="177" textAnchor="end">
                Suwałki
              </text>

              <circle cx="164" cy="222" r="3.2" />
              <text x="174" y="226">
                Szczecin
              </text>

              <circle cx="568" cy="232" r="2.3" />
              <text x="560" y="235" textAnchor="end">
                Łomża
              </text>

              <circle cx="640" cy="264" r="3.2" />
              <text x="630" y="268" textAnchor="end">
                Białystok
              </text>

              <circle cx="332" cy="242" r="3" />
              <text x="322" y="246" textAnchor="end">
                Bydgoszcz
              </text>

              <circle cx="378" cy="266" r="2.8" />
              <text x="388" y="270">
                Toruń
              </text>

              <circle cx="176" cy="284" r="2.4" />
              <text x="185" y="287">
                Gorzów
              </text>

              <circle cx="434" cy="286" r="2.4" />
              <text x="442" y="289">
                Płock
              </text>

              <circle cx="276" cy="336" r="3.4" />
              <text x="266" y="340" textAnchor="end">
                Poznań
              </text>

              <circle cx="172" cy="414" r="2.8" />
              <text x="182" y="418">
                Zielona Góra
              </text>

              <circle cx="346" cy="438" r="2.4" />
              <text x="338" y="441" textAnchor="end">
                Kalisz
              </text>

              <circle cx="438" cy="422" r="3.2" />
              <text x="448" y="426">
                Łódź
              </text>

              <circle cx="526" cy="438" r="2.5" />
              <text x="535" y="441">
                Radom
              </text>

              <circle cx="614" cy="458" r="3.2" />
              <text x="604" y="462" textAnchor="end">
                Lublin
              </text>

              <circle cx="282" cy="475" r="3.6" />
              <text x="272" y="479" textAnchor="end">
                Wrocław
              </text>

              <circle cx="228" cy="506" r="2.3" />
              <text x="237" y="509">
                Wałbrzych
              </text>

              <circle cx="396" cy="488" r="2.5" />
              <text x="405" y="491">
                Częstochowa
              </text>

              <circle cx="342" cy="512" r="2.6" />
              <text x="352" y="516">
                Opole
              </text>

              <circle cx="512" cy="500" r="2.8" />
              <text x="522" y="504">
                Kielce
              </text>

              <circle cx="650" cy="514" r="2.3" />
              <text x="642" y="517" textAnchor="end">
                Zamość
              </text>

              <circle cx="394" cy="552" r="3.2" />
              <text x="384" y="556" textAnchor="end">
                Katowice
              </text>

              <circle cx="592" cy="558" r="3" />
              <text x="582" y="562" textAnchor="end">
                Rzeszów
              </text>

              <circle cx="404" cy="608" r="2.3" />
              <text x="412" y="611">
                Bielsko-Biała
              </text>

              <circle cx="456" cy="587" r="3.6" />
              <text x="466" y="591">
                Kraków
              </text>

              <circle cx="456" cy="634" r="2.3" />
              <text x="456" y="647" textAnchor="middle">
                Zakopane
              </text>
            </g>
            <text className="pl-coord" x="620" y="735">
              50°N / 19°E
            </text>
          </svg>
        </div>

        <div className={`scatter-item sc-1${vis}`} data-depth="0.4" data-rot="-4deg">
          {t.facts.f1}
        </div>
        <div className={`scatter-item sc-2${vis}`} data-depth="0.6" data-rot="3deg">
          {t.facts.f2}
        </div>
        <div className={`scatter-item sc-3${vis}`} data-depth="0.3" data-rot="2deg">
          {t.facts.f3}
        </div>
        <div className={`scatter-item sc-4${vis}`} data-depth="0.5" data-rot="-3deg">
          {t.facts.f4}
        </div>
        <div className={`scatter-item sc-5${vis}`} data-depth="0.2" data-rot="-1deg">
          <span className="o">o</span>
          <span className="c">pcydu</span>
        </div>
        <div className={`scatter-item sc-6${vis}`} data-depth="0.45" data-rot="2deg">
          <span className="label">{t.facts.f6Label}</span>{' '}
          <span className="name-1">Ternikat13</span>, <span className="name-2">Ternikat</span>,{' '}
          <span className="name-3">Ternone</span>
        </div>
        <div className={`scatter-item sc-7${vis}`} data-depth="0.55" data-rot="-2deg">
          {t.facts.f7}
        </div>
        <div className={`scatter-item sc-8${vis}`} data-depth="0.35" data-rot="-1deg">
          {t.facts.f8}
        </div>

        <div
          className={`scatter-item sc-9${vis}${faqOpen ? ' is-open' : ''}`}
          role="button"
          tabIndex={0}
          aria-expanded={faqOpen}
          aria-controls="sc9-answer"
          data-depth="0.22"
          data-rot="1.5deg"
          onPointerEnter={(e) => {
            if (e.pointerType !== 'touch') {
              setFaqHovered(true);
              setFaqDismissed(false);
            }
          }}
          onPointerLeave={(e) => {
            if (e.pointerType !== 'touch') {
              setFaqHovered(false);
              setFaqDismissed(false);
            }
          }}
          onClick={toggleFaq}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggleFaq();
            }
          }}
        >
          <div className="sc-9-head">
            <span className="sc-9-q">{t.facts.f9Question}</span>
            <span className="sc-9-hint">
              {faqOpen ? t.facts.f9HintOpen : t.facts.f9HintClosed}
            </span>
            <ChevronDownIcon className="sc-9-chevron" />
          </div>
          <div className="sc-9-drawer" id="sc9-answer" aria-hidden={!faqOpen}>
            <div className="sc-9-drawer-inner">
              <div className="sc-9-a">{t.facts.f9Answer}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
