import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, HelpCircle } from 'lucide-react';
import { SITE_ORIGIN, useSeo } from '../hooks/useSeo';
import { Link } from '../router/Router';

interface FaqGroup {
  category: string;
  items: { q: string; a: string }[];
}

const FAQ_GROUPS: FaqGroup[] = [
  {
    category: 'General & Pricing',
    items: [
      {
        q: 'Is InvoiceGenTool completely free to use?',
        a: 'Yes. All invoice, quotation, and receipt generators as well as the GST and Discount calculators are free to use without subscriptions, trial limits, or per-invoice fees.',
      },
      {
        q: 'Do I need to create an account or sign in?',
        a: 'No registration or login is required. You can open InvoiceGenTool, enter your invoice details, and download an A4 PDF immediately.',
      },
      {
        q: 'Does InvoiceGenTool add a watermark to exported PDFs?',
        a: 'No. Every PDF you generate contains only your business details, logo, client address, itemized totals, and terms.',
      },
    ],
  },
  {
    category: 'Privacy & Data Storage',
    items: [
      {
        q: 'Where are my saved invoices, logos, and client details stored?',
        a: 'All data is stored locally inside your web browser via LocalStorage. Nothing is uploaded to remote servers or shared with third parties.',
      },
      {
        q: 'How do I back up my saved invoices or move them to another device?',
        a: 'Because records live inside your current browser profile, clearing site data or switching browsers will start fresh. Always download PDF copies of finalized invoices for long-term accounting.',
      },
    ],
  },
  {
    category: 'Templates, PDF Export & Printing',
    items: [
      {
        q: 'What invoice design templates are available?',
        a: 'InvoiceGenTool includes five A4 templates: Simple, Modern, Professional, Classic, and Executive. Modern and Executive also support customizable brand accent colors.',
      },
      {
        q: 'What is the difference between Download PDF and Print?',
        a: 'Download PDF creates and saves an A4 PDF file directly to your device named after your invoice number. Print opens your browser print dialog with clean @media print rules that hide navigation menus and editor panels.',
      },
      {
        q: 'Why does my PDF always render on white paper even when Dark Mode is enabled?',
        a: 'Dark Mode is designed for comfortable screen editing. Exported PDFs and print layouts always use white paper and high-contrast dark ink for professional readability and ink savings.',
      },
    ],
  },
  {
    category: 'Taxes, Currencies, Quotations & Receipts',
    items: [
      {
        q: 'How are discounts and taxes calculated together?',
        a: 'Discounts (percentage or fixed amount) are subtracted from the subtotal first to establish the net taxable amount, and the tax rate is applied to that net figure.',
      },
      {
        q: 'Which currencies are supported?',
        a: 'You can format invoices, quotations, and receipts in USD, EUR, GBP, PKR, INR, CAD, AUD, AED, SAR, SGD, JPY, CHF, and more.',
      },
      {
        q: 'Can I convert a quotation into an invoice?',
        a: 'Yes. Inside the Quotation Generator, click Convert to Invoice to copy all business, client, line item, and tax details into a new numbered invoice automatically.',
      },
    ],
  },
];

export const FaqPage: React.FC = () => {
  const [openKey, setOpenKey] = useState<string | null>('0-0');

  const allItems = useMemo(() => FAQ_GROUPS.flatMap((g) => g.items), []);

  const schema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      url: `${SITE_ORIGIN}/faq`,
      mainEntity: allItems.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    }),
    [allItems]
  );

  useSeo({
    title: 'Frequently Asked Questions (FAQ) – InvoiceGenTool',
    description:
      'Find answers about using InvoiceGenTool: free PDF invoice downloads, browser privacy, templates, GST/discount math, quotations, and payment receipts.',
    keywords:
      'invoicegentool faq, free invoice generator questions, pdf invoice help, local storage invoicing',
    breadcrumbLabel: 'FAQ',
    path: '/faq',
    schema,
  });

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400">
          <HelpCircle className="h-4 w-4" />
          <span>Help &amp; Documentation</span>
        </div>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Frequently Asked Questions
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          Everything you need to know about creating invoices, exporting A4 PDFs, managing browser
          storage, and using our free quotation, receipt, and tax tools.
        </p>
      </section>

      <div className="space-y-6">
        {FAQ_GROUPS.map((group, gIdx) => (
          <section
            key={group.category}
            className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {group.category}
            </h2>
            <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
              {group.items.map((item, iIdx) => {
                const key = `${gIdx}-${iIdx}`;
                const isOpen = openKey === key;
                return (
                  <div key={item.q} className="py-3.5 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenKey(isOpen ? null : key)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-slate-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            Still have a question or suggestion?
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Browse our step-by-step{' '}
            <Link to="/resources" className="font-medium text-blue-600 hover:underline dark:text-blue-400">
              Invoicing Guides
            </Link>{' '}
            or reach out via our Contact page.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/contact"
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            Contact Us
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            <span>Open Invoice Generator</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
};
