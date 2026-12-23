import assert from 'node:assert/strict';
import test from 'node:test';
import vm from 'node:vm';
import { renderContactRedirect } from './contact-redirect.mjs';

const locales = { en: { htmlLang: 'en' }, fr: { htmlLang: 'fr' }, 'pt-br': { htmlLang: 'pt-BR' } };
function destination({ referrer = '', languages = ['en'], locale = null, supported = locales } = {}) {
  const html = renderContactRedirect({ locale, locales: supported });
  let result;
  vm.runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1], {
    URL, document: { referrer }, navigator: { languages },
    location: { origin: 'https://www.incogent.io', replace(value) { result = value; } },
  });
  return result;
}

test('contact follows supported browser languages in preference order with English fallback', () => {
  assert.equal(destination({ languages: ['de-DE', 'fr-CA', 'en-US'] }), '/fr/#contact');
  assert.equal(destination({ languages: ['PT-br'] }), '/pt-br/#contact');
  assert.equal(destination({ languages: ['de'] }), '/en/#contact');
  assert.equal(destination({ languages: [] }), '/en/#contact');
  assert.equal(destination({ languages: ['fr'], supported: { en: locales.en } }), '/en/#contact');
});

test('same-site localized referrer takes precedence, external and invalid referrers do not', () => {
  assert.equal(destination({ referrer: 'https://www.incogent.io/fr/support/', languages: ['en'] }), '/fr/#contact');
  assert.equal(destination({ referrer: 'https://example.com/fr/', languages: ['en'] }), '/en/#contact');
  assert.equal(destination({ referrer: 'invalid', languages: ['fr'] }), '/fr/#contact');
});

test('localized contact aliases preserve their explicit language', () => {
  assert.equal(destination({ locale: 'fr', referrer: 'https://www.incogent.io/en/', languages: ['en'] }), '/fr/#contact');
});

test('redirect includes a no-JavaScript refresh, canonical and clickable fallback', () => {
  for (const locale of [null, 'fr']) {
    const html = renderContactRedirect({ locale, locales });
    const target = `/${locale || 'en'}/#contact`;
    assert.ok(html.includes(`<noscript><meta http-equiv="refresh" content="0;url=${target}"></noscript>`));
    assert.ok(html.includes(`rel="canonical" href="https://www.incogent.io${target}"`));
    assert.ok(html.includes(`<a href="${target}">contact</a>`));
  }
});
