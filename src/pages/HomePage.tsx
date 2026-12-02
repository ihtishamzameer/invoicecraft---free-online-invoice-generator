import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  ChevronDown,
  FileCheck2,
  FileSpreadsheet,
  Percent,
  Receipt,
} from 'lucide-react';
import { AdSlot } from '../components/common/AdSlot';
import { InvoiceBuilder } from '../components/invoice/InvoiceBuilder';
import { useAppStore } from '../context/AppContext';
import { useSeo } from '../hooks/useSeo';
import { Link } from '../router/Router';

const FAQS = [
  {
    q: 'Is InvoiceCraft really free with no signup required?',
    a: 'Yes. You can create unlimited invoices, quotations, and receipts, customize templates, and export A4 PDFs completely free without creating an account or entering payment details.',
  },
  {
    q: 'Where is my invoice and client data stored?',
    a: 'All your invoices, business details, logos, and settings are stored strictly in your own browser using LocalStorage. Nothing is uploaded to external servers.',
  },
  {
    q: 'How do I download my invoice as a PDF?',
    a: 'Click the Download PDF button in the invoice toolbar to generate and save a crisp A4 PDF document immediately—or click Print for browser-native printing with all menus and ads hidden.',
  },
  {
    q: 'Can I add my own logo, taxes, and discounts?',
    a: 'Yes. Upload a PNG, JPG, SVG, or WebP logo, set any tax or GST percentage, apply either percentage or fixed-amount discounts, and switch currencies such as USD, PKR, GBP, EUR, CAD, or INR.',
  },
  {
    q: 'Can I save invoices and edit or duplicate them later?',
    a: 'Yes. Saving an invoice stores it in your local Invoice History where you can search, filter by Paid, Unpaid, or Overdue, edit details, or duplicate an invoice with a fresh unique number.',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01. Enter Business & Client Details',
    detail:
      'Add your company name, logo, contact details, and client billing address—or load your saved defaults from Settings in one click.',
  },
  {
    step: '02. Add Line Items & Taxes',
    detail:
      'Enter item descriptions, quantities, and unit prices. Subtotal, percentage or fixed discounts, and tax amounts compute automatically.',
  },
  {
    step: '03. Pick a Design & Download PDF',
    detail:
      'Switch between Simple, Modern, Professional, Classic, and Executive A4 layouts in real time, save to your browser history, and download your PDF.',
  },
];

const FEATURES = [
  {
    title: '01. Five A4 Invoice Design Variants',
    description:
      'Preview every edit live across Simple, Modern, Professional, Classic, and Executive layouts with customizable accent colors.',
  },
  {
    title: '02. Multi-Currency & Tax Precision',
    description:
      'Format invoices accurately in USD, PKR, GBP, EUR, INR, AED, and more with automatic rounding and clear tax/discount breakdowns.',
  },
  {
    title: '03. Local History & Status Tracking',
    description:
      'Keep your billing organized locally with Paid, Unpaid, and Overdue filters, instant duplication, and dashboard summaries.',
  },
  {
    title: '04. Complete Free Billing Suite',
    description:
      'Switch seamlessly between invoices, quotations with one-click invoice conversion, payment receipts, and GST or discount calculators.',
  },
];

const BENEFITS = [
  {
    title: 'Privacy by Architecture',
    detail: 'Zero cloud tracking of your client names, rates, or revenue figures—your browser owns the data.',
  },
  {
    title: 'Clean Print & PDF Output',
    detail: 'Navigation, editors, and ad units are stripped automatically when printing or saving as PDF.',
  },
  {
    title: 'Consistent Branding',
    detail: 'Save your business logo, default currency, tax rate, and invoice numbering pattern once in Settings.',
  },
];

export const HomePage: React.FC = () => {
  const { setEditingInvoiceId } = useAppStore();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const schema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          name: 'InvoiceCraft – Free Online Invoice Generator',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'All',
          featureList: [
            'Simple, Modern, Professional, Classic, and Executive invoice templates',
            'Instant A4 PDF invoice download and print export',
            'Multi-currency support including USD, EUR, GBP, PKR, INR, CAD, AUD',
            'Automatic tax, GST, and percentage or fixed discount calculations',
            'Local browser storage history with Paid, Unpaid, and Overdue tracking',
          ],
          description:
            'Generate professional invoices online for free. Customize templates, calculate taxes, manage your invoices, and download PDF documents instantly.',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
        {
          '@type': 'HowTo',
          name: 'How to Create and Download a Free Invoice Online',
          step: HOW_IT_WORKS.map((item, idx) => ({
            '@type': 'HowToStep',
            position: idx + 1,
            name: item.step,
            text: item.detail,
          })),
        },
        {
          '@type': 'FAQPage',
          mainEntity: FAQS.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        },
      ],
    }),
    []
  );

  useSeo({
    title: 'InvoiceCraft – Free Online Invoice Generator & PDF Maker',
    description:
      'Create professional invoices online for free. Choose Simple, Modern, or Professional designs, calculate taxes and discounts, and download A4 PDF invoices instantly.',
    keywords:
      'free online invoice generator, invoice generator pdf, free invoice maker, printable invoice template, freelance invoice generator, gst invoice generator',
    path: '/',
    schema,
  });

  const scrollToGenerator = () => {
    setEditingInvoiceId(null);
    const el = document.getElementById('generator');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="no-print rounded-2xl border border-slate-200 bg-white px-6 py-10 sm:px-10 sm:py-12 dark:border-slate-800 dark:bg-slate-900">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
            Free Online Billing & PDF Workspace
          </p>
          <h1
            className="mt-3 font-display font-extrabold tracking-tight text-slate-900 dark:text-white"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', textWrap: 'balance' }}
          >
            Create Professional Invoices in Seconds
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Generate professional invoices online for free. Customize templates, calculate taxes,
            manage your invoices, and download PDF documents instantly. No registration required.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={scrollToGenerator}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <span>Create Invoice</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <span>Open Dashboard</span>
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
            <span>5 A4 PDF Designs</span>
            <span aria-hidden="true">·</span>
            <span>Instant PDF Download</span>
            <span aria-hidden="true">·</span>
            <span>12+ Currencies</span>
            <span aria-hidden="true">·</span>
            <span>Zero Sign-Up</span>
          </div>
        </div>
      </section>

      {/* Core Invoice Generator */}
      <InvoiceBuilder />

      {/* Non-intrusive AdSense Space below Generator */}
      <AdSlot slotName="home-below-generator" />

      {/* Features Section */}
      <section className="no-print space-y-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Built for Fast, Accurate Invoicing
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Every workflow is engineered to take you from blank draft to clean client-ready PDF in under a minute.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {FEATURES.map((feat) => (
            <div
              key={feat.title}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                {feat.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="no-print rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          How It Works
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOW_IT_WORKS.map((item) => (
            <div key={item.step} className="space-y-2">
              <h3 className="font-display text-base font-semibold text-blue-600 dark:text-blue-400">
                {item.step}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits & Related Tools */}
      <section className="no-print grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Why Freelancers & Small Teams Choose InvoiceCraft
          </h2>
          <div className="mt-5 space-y-4 divide-y divide-slate-100 dark:divide-slate-800">
            {BENEFITS.map((b, idx) => (
              <div key={b.title} className={idx > 0 ? 'pt-4' : ''}>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{b.title}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{b.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            More Free Billing & Financial Tools
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Explore specialized tools built on the same clean templates and calculation engine.
          </p>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Link
              to="/quotation-generator"
              className="group rounded-lg border border-slate-200 p-4 transition-colors hover:border-blue-500 dark:border-slate-800 dark:hover:border-blue-500"
            >
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                <FileSpreadsheet className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span>Quotation Generator</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Send project estimates with validity dates and convert accepted quotes into invoices in one click.
              </p>
            </Link>

            <Link
              to="/receipt-generator"
              className="group rounded-lg border border-slate-200 p-4 transition-colors hover:border-blue-500 dark:border-slate-800 dark:hover:border-blue-500"
            >
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                <Receipt className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span>Receipt Generator</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Issue official payment confirmations showing payment method, reference ID, and balance paid.
              </p>
            </Link>

            <Link
              to="/gst-calculator"
              className="group rounded-lg border border-slate-200 p-4 transition-colors hover:border-blue-500 dark:border-slate-800 dark:hover:border-blue-500"
            >
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                <Calculator className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span>GST Calculator</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Calculate GST-inclusive and GST-exclusive totals with automatic CGST/SGST splits.
              </p>
            </Link>

            <Link
              to="/discount-calculator"
              className="group rounded-lg border border-slate-200 p-4 transition-colors hover:border-blue-500 dark:border-slate-800 dark:hover:border-blue-500"
            >
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                <Percent className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span>Discount Calculator</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Compute single or stacked discounts, fixed markdowns, and post-discount tax totals.
              </p>
            </Link>
          </div>

          <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Specialized Billing Guides:
            </p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-medium text-blue-600 dark:text-blue-400">
              <Link to="/free-invoice-generator" className="hover:underline">
                Free Invoice Generator
              </Link>
              <Link to="/invoice-generator-pdf" className="hover:underline">
                Invoice Generator PDF
              </Link>
              <Link to="/freelance-invoice-generator" className="hover:underline">
                Freelance Invoice Generator
              </Link>
              <Link to="/gst-invoice-generator" className="hover:underline">
                GST Invoice Generator
              </Link>
              <Link to="/free-quotation-maker" className="hover:underline">
                Free Quotation Maker
              </Link>
              <Link to="/free-receipt-generator" className="hover:underline">
                Free Receipt Generator
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="no-print rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <FileCheck2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-6 divide-y divide-slate-200 dark:divide-slate-800">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q} className="py-4 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-slate-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
