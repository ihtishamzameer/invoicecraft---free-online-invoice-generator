import { useEffect } from 'react';

export const SITE_ORIGIN = 'https://invoicegentool.netlify.app';
export const SITE_NAME = 'InvoiceGenTool';
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/og-image.jpg`;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  breadcrumbLabel?: string;
  breadcrumbs?: BreadcrumbItem[];
  ogType?: 'website' | 'article';
  noindex?: boolean;
  schema?: Record<string, unknown>;
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function useSeo({
  title,
  description,
  path,
  keywords,
  breadcrumbLabel,
  breadcrumbs,
  ogType = 'website',
  noindex = false,
  schema,
}: SeoConfig) {
  useEffect(() => {
    document.title = title;

    const normalizedPath = path === '/' ? '/' : path.replace(/\/+$/, '');
    const canonicalUrl = `${SITE_ORIGIN}${normalizedPath}`;

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    if (keywords) {
      setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);
    }
    setMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      noindex ? 'noindex, follow' : 'index, follow'
    );
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', ogType);
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', DEFAULT_OG_IMAGE);
    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', DEFAULT_OG_IMAGE);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const resolvedBreadcrumbs: BreadcrumbItem[] | null =
      breadcrumbs && breadcrumbs.length > 0
        ? breadcrumbs
        : normalizedPath !== '/' && !noindex
        ? [
            { name: 'Home', path: '/' },
            { name: breadcrumbLabel || title.split('–')[0].trim(), path: normalizedPath },
          ]
        : null;

    const breadcrumbSchema = resolvedBreadcrumbs
      ? {
          '@type': 'BreadcrumbList',
          itemListElement: resolvedBreadcrumbs.map((crumb, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: crumb.name,
            item: `${SITE_ORIGIN}${crumb.path === '/' ? '/' : crumb.path}`,
          })),
        }
      : null;

    const combinedSchema = schema
      ? breadcrumbSchema
        ? {
            '@context': 'https://schema.org',
            '@graph': [
              ...(Array.isArray((schema as { '@graph'?: unknown[] })['@graph'])
                ? ((schema as { '@graph': unknown[] })['@graph'] as Record<string, unknown>[])
                : [
                    Object.fromEntries(
                      Object.entries(schema).filter(([k]) => k !== '@context')
                    ),
                  ]),
              breadcrumbSchema,
            ],
          }
        : schema
      : breadcrumbSchema
      ? { '@context': 'https://schema.org', ...breadcrumbSchema }
      : null;

    const existingJsonLd = document.head.querySelector<HTMLScriptElement>(
      'script[data-seo-jsonld="true"]'
    );
    if (combinedSchema) {
      const script = existingJsonLd ?? document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-jsonld', 'true');
      script.textContent = JSON.stringify(combinedSchema);
      if (!existingJsonLd) {
        document.head.appendChild(script);
      }
    } else if (existingJsonLd) {
      existingJsonLd.remove();
    }
  }, [title, description, path, keywords, breadcrumbLabel, breadcrumbs, ogType, noindex, schema]);
}
