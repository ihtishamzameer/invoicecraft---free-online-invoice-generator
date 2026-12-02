import { useEffect } from 'react';

export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  breadcrumbLabel?: string;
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

export function useSeo({ title, description, path, keywords, breadcrumbLabel, schema }: SeoConfig) {
  useEffect(() => {
    document.title = title;

    const origin = window.location.origin;
    const normalizedPath = path === '/' ? '/' : path;
    const canonicalUrl = `${origin}${normalizedPath}`;

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    if (keywords) {
      setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);
    }
    setMetaTag('meta[name="robots"]', 'name', 'robots', 'index, follow');
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const breadcrumbSchema =
      normalizedPath !== '/'
        ? {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: `${origin}/`,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: breadcrumbLabel || title.split('–')[0].trim(),
                item: canonicalUrl,
              },
            ],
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

    const existingJsonLd = document.head.querySelector<HTMLScriptElement>('script[data-seo-jsonld="true"]');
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
  }, [title, description, path, keywords, breadcrumbLabel, schema]);
}
