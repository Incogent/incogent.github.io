import { DEFAULT_LOCALE, LOCALES, SITE_NAME, SITE_URL, localePath } from './site-config.mjs';

// Keep aliases build-managed so newly enabled locales work without copied HTML.
export function renderContactRedirect({ locale = null, locales = LOCALES, defaultLocale = DEFAULT_LOCALE } = {}) {
  const fallback = `${localePath(locale || defaultLocale)}#contact`;
  const config = JSON.stringify({ locale, locales, defaultLocale }).replaceAll('<', '\\u003c');
  return `<!doctype html><html lang="${locales[locale || defaultLocale].htmlLang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>Redirecting | ${SITE_NAME}</title><link rel="canonical" href="${SITE_URL}${fallback}"><script>
(() => {
  const { locale, locales, defaultLocale } = ${config};
  const available = Object.keys(locales);
  let selected = locale;
  if (!selected) {
    try {
      const previous = new URL(document.referrer);
      const candidate = previous.pathname.split('/')[1];
      if (previous.origin === location.origin && available.includes(candidate)) selected = candidate;
    } catch (_) {}
    if (!selected) {
      for (const language of navigator.languages || [navigator.language]) {
        const tag = String(language || '').toLowerCase().replaceAll('_', '-');
        selected = available.find(key => key.toLowerCase() === tag || locales[key].htmlLang.toLowerCase() === tag)
          || available.find(key => key.toLowerCase() === tag.split('-')[0]);
        if (selected) break;
      }
    }
  }
  location.replace('/' + (selected || defaultLocale) + '/#contact');
})();
</script><noscript><meta http-equiv="refresh" content="0;url=${fallback}"></noscript></head><body><p>Redirecting to <a href="${fallback}">contact</a>...</p></body></html>`;
}
