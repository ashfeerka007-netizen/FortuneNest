import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

export interface BreadcrumbCrumb {
  name: string;
  path: string;
}

export interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  breadcrumbs?: BreadcrumbCrumb[];
}

function setMetaTag(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function usePageMeta({
  title,
  description,
  path,
  ogImage = '/images/hero-fortune-nest.jpg',
  breadcrumbs,
}: PageMetaOptions) {
  useEffect(() => {
    const base = siteConfig.productionUrl.replace(/\/$/, '');
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${base}${normalizedPath}`;
    const absoluteImage = ogImage.startsWith('http')
      ? ogImage
      : `${base}${ogImage.startsWith('/') ? ogImage : `/${ogImage}`}`;

    document.title = title;
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', absoluteImage);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', absoluteImage);

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // Breadcrumb structured data
    const existingScript = document.getElementById('breadcrumb-ld');
    if (breadcrumbs && breadcrumbs.length > 0) {
      const ldJson = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: `${base}${crumb.path.startsWith('/') ? crumb.path : `/${crumb.path}`}`,
        })),
      };
      const script = existingScript || document.createElement('script');
      script.id = 'breadcrumb-ld';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(ldJson);
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, path, ogImage, breadcrumbs]);
}
