import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ChevronDown,
  FileCheck2,
  FileSpreadsheet,
  Percent,
  Receipt,
} from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import { InvoiceBuilder } from '../components/invoice/InvoiceBuilder';
import { useAppStore } from '../context/AppContext';
import { SITE_ORIGIN, useSeo } from '../hooks/useSeo';
import { Link } from '../router/Router';

const FAQS = [
  {
    q: 'Is InvoiceGenTool free to use without registration?',
    a: 'Yes. You can create unlimited invoices, quotations, and payment receipts, customize A4 templates, and download PDF files completely free without creating an account.',
  },
  {
    q: 'Where is my invoice and client data stored?',
    a: 'All business details, logos, client addresses, and saved invoices stay inside your browser using LocalStorage. Your billing information is never uploaded to external servers.',
  },
  {
    q: 'What download and export formats are supported?',
    a: 'InvoiceGenTool generates crisp A4 PDF files directly with one click on Download PDF, and also provides a clean Print option that hides menus and controls for browser Print-to-PDF or physical printing.',
  },
  {
    q: 'What customization options can I apply to my invoice?',
    a: 'You can upload your PNG, JPG, SVG, or WebP business logo, choose from five A4 layouts (Simple, Modern, Professional, Classic, and Executive), customize accent colors, switch across 12+ currencies, and add taxes, discounts, notes, and payment terms.',
  },
  {
    q: 'Can I save, edit, or duplicate invoices later?',
    a: 'Yes. Clicking Save Invoice stores the document in your local Invoice History, where you can filter by Paid, Unpaid, or Overdue, edit fields anytime, or duplicate an existing invoice with a fresh sequential number.',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01. Enter Business & Client Details',
    detail:
      'Add your business name, logo, tax ID, and client billing details—or load your saved defaults from Settings in one click.',
  },
  {
    step: '02. Add Line Items, Discounts & Taxes',
    detail:
      'List services or products with quantities and unit prices. Subtotals, percentage or fixed discounts, and tax rates compute automatically.',
  },
  {
    step: '03. Customize Template & Download PDF',
    detail:
      'Switch between five A4 designs and accent colors with live preview, save to your browser history, and download your invoice PDF instantly.',
  },
];

const AUDIENCES = [
  {
    title: 'Freelancers & Independent Contractors',
    detail:
      'Bill hourly work or milestone projects in your client’s currency with clear due dates and payment instructions.',
  },
  {
    title: 'Small Businesses & Service Providers',
    detail:
      'Create branded invoices, quotations, and payment receipts from any desktop or mobile browser without monthly software fees.',
  },
  {
    title: 'Consultants & Creative Agencies',
    detail:
      'Convert approved project estimates into numbered invoices in one click and keep recurring client billing organized locally.',
  },
  {
    title: 'Tax & GST Registered Sellers',
    detail:
      'Include your GSTIN, VAT, or EIN number, apply custom tax percentages, and cross-check figures using our built-in GST Calculator.',
  },
];

const BENEFITS = [
  {
    title: 'Privacy by Architecture',
    detail:
      'Zero server databases tracking your client lists, rates, or revenue—everything remains in your browser.',
  },
  {
    title: 'Clean A4 PDF & Print Output',
    detail:
      'Export true vector-text A4 PDFs without watermarks, or print directly with navigation and editor panels automatically hidden.',
  },
  {
    title: 'Reusable Workspace Defaults',
    detail:
      'Save your company logo, preferred currency, default tax rate, and sequential invoice numbering pattern once in Settings.',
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
          name: 'InvoiceGenTool – Free Online Invoice Generator',
          url: `${SITE_ORIGIN}/`,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'All',
          browserRequirements: 'Requires JavaScript',
          featureList: [
            'Simple, Modern, Professional, Classic, and Executive A4 invoice templates',
            'Instant A4 PDF invoice download and print export',
            'Multi-currency support including USD, EUR, GBP, PKR, INR, CAD, AUD',
            'Automatic tax, GST, and percentage or fixed discount calculations',
            'Local browser storage history with Paid, Unpaid, and Overdue tracking',
          ],
          description:
            'Create professional invoices online with InvoiceGenTool. Generate, customize, and download invoices easily using our free online invoice generator.',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
        {
          '@type': 'SoftwareApplication',
          name: 'InvoiceGenTool',
          url: `${SITE_ORIGIN}/`,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
        {
          '@type': 'HowTo',
          name: 'How to Generate an Invoice Online With InvoiceGenTool',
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
    title: 'Free Invoice Generator Online – Create Professional Invoices',
    description:
      'Create professional invoices online with InvoiceGenTool. Generate, customize, and download invoices easily using our free online invoice generator.',
    keywords:
      'free invoice generator, online invoice generator, invoice generator online, invoice maker, free invoice maker, create invoice online, pdf invoice generator, professional invoice generator',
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
      {/* Concise Above-the-Fold Hero keeping the Generator Immediately Accessible */}
      <section className="no-print rounded-2xl border border-slate-200 bg-white px-6 py-7 sm:px-10 sm:py-9 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5">
              <BrandLogo size="sm" showWordmark={false} />
              <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                InvoiceGenTool · Free Online Billing &amp; PDF Workspace
              </p>
            </div>
            <h1
              className="mt-3 font-display font-extrabold tracking-tight text-slate-900 dark:text-white"
              style={{ fontSize: 'clamp(1.85rem, 3.6vw, 2.85rem)', textWrap: 'balance' }}
            >
              Free Online Invoice Generator
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Create professional invoices online with InvoiceGenTool. Add your logo, calculate
              taxes and discounts automatically, preview five A4 templates live, and download
              print-ready PDF invoices with zero registration.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              <span>5 A4 PDF Templates</span>
              <span aria-hidden="true">·</span>
              <span>Direct PDF Download &amp; Print</span>
              <span aria-hidden="true">·</span>
              <span>12+ Currencies</span>
              <span aria-hidden="true">·</span>
              <span>No Sign-Up Required</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={scrollToGenerator}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <span>Start New Invoice</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/invoices"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <span>Saved History</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Core Invoice Generator — Directly Visible */}
      <InvoiceBuilder />

      {/* How to Generate an Invoice */}
      <section className="no-print rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          How to Generate an Invoice in Three Steps
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          InvoiceGenTool turns itemized billing into a fast browser workflow—from entering line
          items to exporting an A4 PDF ready to email to your client.
        </p>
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

      {/* Who Should Use InvoiceGenTool & Customization Capabilities */}
      <section className="no-print space-y-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Who Uses InvoiceGenTool &amp; What You Can Customize
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Designed for anyone who needs accurate, well-formatted invoices without heavy
            accounting software. Customize templates, upload your logo, set taxes or discounts, and
            export A4 PDFs or print copies immediately.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {AUDIENCES.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits & Related Tools / Landing Pages */}
      <section className="no-print grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Why Use InvoiceGenTool
          </h2>
          <div className="mt-5 space-y-4 divide-y divide-slate-100 dark:divide-slate-800">
            {BENEFITS.map((b, idx) => (
              <div key={b.title} className={idx > 0 ? 'pt-4' : ''}>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{b.title}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{b.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
            <Link
              to="/resources"
              className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Read Invoicing Guides &amp; Best Practices</span>
            </Link>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            More Free Billing &amp; Financial Tools
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Create estimates, confirm payments, and verify tax or discount math using the same clean
            A4 design engine.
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
                Send project estimates with validity dates and convert approved quotes into invoices
                in one click.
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
                Issue payment confirmation receipts showing method, reference ID, amount paid, and
                balance remaining.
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
                Calculate GST-inclusive and GST-exclusive totals with automatic CGST and SGST
                splits.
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
                Compute single or stacked percentage discounts, fixed markdowns, and post-discount
                tax totals.
              </p>
            </Link>
          </div>

          <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Explore Invoice Templates &amp; Use Cases:
            </p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-medium text-blue-600 dark:text-blue-400">
              <Link to="/free-invoice-generator" className="hover:underline">
                Free Invoice Generator
              </Link>
              <Link to="/online-invoice-maker" className="hover:underline">
                Online Invoice Maker
              </Link>
              <Link to="/pdf-invoice-generator" className="hover:underline">
                PDF Invoice Generator
              </Link>
              <Link to="/invoice-generator-for-freelancers" className="hover:underline">
                For Freelancers
              </Link>
              <Link to="/invoice-generator-for-small-business" className="hover:underline">
                For Small Business
              </Link>
              <Link to="/professional-invoice-generator" className="hover:underline">
                Professional Invoice Generator
              </Link>
              <Link to="/gst-invoice-generator" className="hover:underline">
                GST Invoice Generator
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="no-print rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <FileCheck2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>
          <Link
            to="/faq"
            className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            View all FAQs →
          </Link>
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
