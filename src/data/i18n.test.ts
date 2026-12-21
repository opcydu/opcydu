import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeLang, SUPPORTED_LANGS, TRANSLATIONS } from './i18n';

test('normalizeLang supports PL, RU, UKR, ENG aliases and safely defaults', () => {
  assert.equal(normalizeLang('pl'), 'pl');
  assert.equal(normalizeLang('PL'), 'pl');
  assert.equal(normalizeLang('ru'), 'ru');
  assert.equal(normalizeLang('ukr'), 'ukr');
  assert.equal(normalizeLang('uk'), 'ukr');
  assert.equal(normalizeLang('ua'), 'ukr');
  assert.equal(normalizeLang('UKR'), 'ukr');
  assert.equal(normalizeLang('eng'), 'eng');
  assert.equal(normalizeLang('en'), 'eng');
  assert.equal(normalizeLang('ENG'), 'eng');
  assert.equal(normalizeLang('de'), 'ru');
  assert.equal(normalizeLang(null), 'ru');
});

test('all supported locales contain identical prompt response counts and valid typo word', () => {
  for (const lang of SUPPORTED_LANGS) {
    const t = TRANSLATIONS[lang];
    assert.equal(t.prompt.responses.length, 5, `${lang} must have 5 prompt responses`);
    assert.equal(t.projects.items.length, 3, `${lang} must have 3 showcase projects`);
    assert.ok(t.marquee.length === 6, `${lang} must have 6 marquee items`);
    const idx = t.prompt.fullText.indexOf(t.prompt.typoWord);
    assert.ok(idx >= 0, `${lang} typoWord "${t.prompt.typoWord}" must exist inside fullText`);
    assert.ok(t.facts.f9Answer.length > 0, `${lang} fact 9 answer must be non-empty`);
  }
});

test('all supported locales have exact same top-level key shape', () => {
  const refKeys = Object.keys(TRANSLATIONS.ru).sort();
  for (const lang of SUPPORTED_LANGS) {
    assert.deepEqual(Object.keys(TRANSLATIONS[lang]).sort(), refKeys);
  }
});
