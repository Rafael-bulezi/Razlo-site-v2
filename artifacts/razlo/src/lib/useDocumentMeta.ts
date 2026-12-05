import { useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

const BASE_ORIGIN = 'https://www.razlo.digital';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function useDocumentMeta(title: string, description: string, canonicalPath?: string) {
  const { lang } = useLanguage();

  useEffect(() => {
    const rawPath = canonicalPath ?? window.location.pathname ?? '/';
    const normalizedPath = rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '');
    const canonicalUrl = `${BASE_ORIGIN}${normalizedPath}`;

    document.documentElement.lang = lang;
    document.title = title;

    upsertMeta('name', 'description', description);
    upsertLink('canonical', canonicalUrl);
    upsertLink('alternate', canonicalUrl, 'en');
    upsertLink('alternate', `${canonicalUrl}?lang=pt`, 'pt');
    upsertLink('alternate', canonicalUrl, 'x-default');

    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:locale', lang === 'pt' ? 'pt_PT' : 'en_US');

    upsertMeta('name', 'twitter:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
  }, [title, description, canonicalPath, lang]);
}
