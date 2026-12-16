import { useEffect } from 'react';
import { seo, siteUrl } from '@/data/profile';

interface SeoProps {
  title?: string;
  description?: string;
  /** Path beginning with "/", used for the canonical URL. */
  path?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
}

function setMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

/**
 * Per-route document metadata.
 *
 * Implemented as a small effect rather than a helmet dependency: the base tags
 * live in index.html for crawlers that do not execute scripts, and routes only
 * need to override title, description and canonical.
 */
export function Seo({
  title,
  description = seo.description,
  path = '/',
  type = 'website',
  noIndex = false,
}: SeoProps) {
  const fullTitle = title ? `${title} | ${seo.shortTitle}` : seo.title;
  const canonical = `${siteUrl.replace(/\/$/u, '')}${path}`;

  useEffect(() => {
    document.title = fullTitle;

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonical);
    setMeta('meta[property="og:type"]', 'property', 'og:type', type);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      noIndex ? 'noindex, nofollow' : 'index, follow',
    );

    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = canonical;
  }, [fullTitle, description, canonical, type, noIndex]);

  return null;
}
