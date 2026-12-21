import React from 'react';
import type { LocaleDictionary } from '../data/i18n';
import { ArrowDownIcon } from './Icons';

interface ContactFooterProps {
  t: LocaleDictionary;
  onBackToTop: () => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ t, onBackToTop }) => {
  const year = new Date().getFullYear();

  return (
    <section className="contact-section" id="contact" aria-label={t.nav.contact}>
      <div className="quote-wrap" data-reveal>
        <blockquote className="quote">{t.quote.text}</blockquote>
        <cite className="quote-author">{t.quote.author}</cite>
      </div>
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="o">o</span>
            <span className="c">pcydu</span>
          </div>
          <div className="footer-copy">
            {t.footer.madeWith} <span className="author">opcydu</span> — © {year}
          </div>
          <button className="footer-top" type="button" onClick={onBackToTop}>
            {t.footer.backToTop}
            <ArrowDownIcon />
          </button>
        </div>
      </footer>
    </section>
  );
};
