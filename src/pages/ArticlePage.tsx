import React, { useMemo } from 'react';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { getArticleBySlug, GUIDE_ARTICLES } from '../data/articles';
import { SITE_ORIGIN, useSeo } from '../hooks/useSeo';
import { Link } from '../router/Router';

export const ArticlePage: React.FC<{ slug: string }> = ({ slug }) => {
  const article = getArticleBySlug(slug);

  const schema = useMemo(() => {
    if (!article) return undefined;
    return {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.metaDescription,
      datePublished: article.publishedDate,
      dateModified: article.publishedDate,
      mainEntityOfPage: `${SITE_ORIGIN}/resources/${article.slug}`,
      author: {
        '@type': 'Organization',
        name: 'InvoiceGenTool',
        url: `${SITE_ORIGIN}/`,
      },
      publisher: {
        '@type': 'Organization',
        name: 'InvoiceGenTool',
        url: `${SITE_ORIGIN}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_ORIGIN}/favicon.svg`,
        },
      },
    };
  }, [article]);

  useSeo({
    title: article ? article.seoTitle : 'Article Not Found – InvoiceGenTool',
    description: article
      ? article.metaDescription
      : 'The requested guide could not be found on InvoiceGenTool.',
    keywords: article?.keywords,
    path: article ? `/resources/${article.slug}` : `/resources/${slug}`,
    ogType: article ? 'article' : 'website',
    noindex: !article,
    breadcrumbs: article
      ? [
          { name: 'Home', path: '/' },
          { name: 'Resources', path: '/resources' },
          { name: article.title, path: `/resources/${article.slug}` },
        ]
      : undefined,
    schema,
  });

  if (!article) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Guide Not Found
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          The requested article does not exist. Browse all available invoicing guides below.
        </p>
        <Link
          to="/resources"
          className="mt-5 inline-flex rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Back to Resources
        </Link>
      </div>
    );
  }

  const otherArticles = GUIDE_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-semibold text-blue-600 dark:text-blue-400">{article.category}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {article.readTime}
          </span>
          <span aria-hidden="true">·</span>
          <span>Updated {article.publishedDate}</span>
        </div>

        <h1
          className="mt-3 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
          style={{ textWrap: 'balance' }}
        >
          {article.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {article.summary}
        </p>

        <div className="mt-8 space-y-8 border-t border-slate-200 pt-8 dark:border-slate-800">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300"
                >
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {section.exampleBox && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                    {section.exampleBox.title}
                  </h3>
                  <div className="mt-2 space-y-1 font-mono text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {section.exampleBox.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Contextual CTA */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-blue-200 bg-blue-50/70 p-5 dark:border-blue-900/60 dark:bg-blue-950/30">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Ready to create your document?
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Try InvoiceGenTool directly in your browser—free and without registration.
            </p>
          </div>
          <Link
            to={article.ctaTo}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-700"
          >
            <span>{article.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Related Links */}
        <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
          <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
            Related Tools &amp; Guides
          </h2>
          <div className="mt-2.5 flex flex-wrap gap-4 text-sm font-medium text-blue-600 dark:text-blue-400">
            {article.relatedLinks.map((lnk) => (
              <Link key={lnk.to} to={lnk.to} className="hover:underline">
                {lnk.label}
              </Link>
            ))}
          </div>
        </div>
      </article>

      {/* More Guides */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
            More Invoicing Guides
          </h2>
          <Link
            to="/resources"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Resources</span>
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {otherArticles.map((other) => (
            <Link
              key={other.slug}
              to={`/resources/${other.slug}`}
              className="rounded-lg border border-slate-200 p-3.5 transition-colors hover:border-blue-500 dark:border-slate-800 dark:hover:border-blue-500"
            >
              <p className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                {other.category}
              </p>
              <p className="mt-1 text-xs font-semibold leading-snug text-slate-900 dark:text-white">
                {other.title}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
