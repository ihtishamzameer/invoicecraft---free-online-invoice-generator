import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { GUIDE_ARTICLES } from '../data/articles';
import { SITE_ORIGIN, useSeo } from '../hooks/useSeo';
import { Link } from '../router/Router';

const CATEGORIES = ['All', 'Getting Started', 'Freelancers', 'Small Business', 'Billing Math'] as const;

export const ResourcesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return GUIDE_ARTICLES;
    return GUIDE_ARTICLES.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  const schema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Invoicing Guides & Resources – InvoiceGenTool',
      url: `${SITE_ORIGIN}/resources`,
      description:
        'Practical guides on creating invoices online, formatting PDFs, calculating taxes and discounts, and managing small business or freelance billing.',
      hasPart: GUIDE_ARTICLES.map((a) => ({
        '@type': 'Article',
        headline: a.title,
        url: `${SITE_ORIGIN}/resources/${a.slug}`,
      })),
    }),
    []
  );

  useSeo({
    title: 'Invoicing Guides & Billing Resources – InvoiceGenTool',
    description:
      'Read practical guides on creating free online invoices, formatting A4 PDFs, calculating GST and discounts, and managing freelance or small business billing.',
    keywords:
      'invoicing guides, how to create an invoice, freelance billing tips, invoice vs receipt, calculate invoice totals',
    breadcrumbLabel: 'Resources',
    path: '/resources',
    schema,
  });

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white px-6 py-9 sm:px-10 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400">
          <BookOpen className="h-4 w-4" />
          <span>InvoiceGenTool Learning Center</span>
        </div>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Invoicing Guides &amp; Billing Resources
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          Clear, practical articles covering everything from invoice checklists and numbering formats
          to calculating discounts, GST, and exporting clean A4 PDFs.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {filteredArticles.map((article) => (
          <article
            key={article.slug}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-blue-500 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {article.readTime}
                </span>
              </div>
              <h2 className="mt-2 font-display text-lg font-bold leading-snug text-slate-900 dark:text-white">
                <Link
                  to={`/resources/${article.slug}`}
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {article.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {article.summary}
              </p>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
              <Link
                to={`/resources/${article.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
              >
                <span>Read guide</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
