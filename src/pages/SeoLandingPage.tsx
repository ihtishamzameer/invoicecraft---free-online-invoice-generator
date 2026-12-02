import React, { useMemo } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AdSlot } from '../components/common/AdSlot';
import { useAppStore } from '../context/AppContext';
import { useSeo } from '../hooks/useSeo';
import { Link, useRouter } from '../router/Router';

export interface SeoLandingConfig {
  slug: string;
  titleTag: string;
  metaDescription: string;
  keywords: string;
  kicker: string;
  h1: string;
  intro: string;
  ctaLabel: string;
  ctaTarget: string;
  sections: { heading: string; body: string }[];
  checklist: string[];
  faqs: { q: string; a: string }[];
  relatedLinks: { label: string; to: string }[];
}

export const SEO_LANDING_CONFIGS: Record<string, SeoLandingConfig> = {
  '/free-invoice-generator': {
    slug: '/free-invoice-generator',
    titleTag: 'Free Invoice Generator – Create & Download PDF Invoices | InvoiceCraft',
    metaDescription:
      'Use our free online invoice generator to create unlimited, itemized invoices with taxes, discounts, and logos. Save locally and download PDFs with no signup.',
    keywords:
      'free invoice generator, online invoice maker, create invoice online free, printable invoice template, free billing generator',
    kicker: 'Online Billing Workspace',
    h1: 'Free Invoice Generator With Zero Sign-Up',
    intro:
      'Generate unlimited client invoices in minutes without creating an account, connecting a credit card, or hitting monthly document caps. Everything runs locally in your browser.',
    ctaLabel: 'Open Free Invoice Generator',
    ctaTarget: '/#generator',
    sections: [
      {
        heading: 'Built for Speed Without Account Friction',
        body: 'Most invoicing apps lock basic PDF exports or logo uploads behind trial walls. InvoiceCraft loads directly into a structured editor paired with a live A4 sheet so you can finish billing between client calls.',
      },
      {
        heading: 'Automatic Totals, Taxes & Currency Formatting',
        body: 'Enter quantities and unit prices for any number of line items. Subtotal, percentage or fixed discounts, and tax rates compute automatically in USD, PKR, GBP, EUR, INR, AED, and other global currencies.',
      },
      {
        heading: 'Reusable Defaults & Local History',
        body: 'Save your company logo, address, payment instructions, and invoice numbering pattern once in Settings. Every saved invoice stays searchable in your browser history for effortless duplication or status updates.',
      },
    ],
    checklist: [
      'No registration, watermarks, or monthly invoice limits',
      'Five switchable A4 designs: Simple, Modern, Professional, Classic, Executive',
      'Searchable local history with Paid, Unpaid, and Overdue filters',
      'One-click duplication with automatic sequential invoice numbering',
    ],
    faqs: [
      {
        q: 'Are there any limits on how many free invoices I can create?',
        a: 'No. Because all documents are processed and stored in your browser, you can create, edit, duplicate, and export as many invoices as you need.',
      },
      {
        q: 'Will the InvoiceCraft brand name appear as a watermark on my PDF?',
        a: 'Never. Your exported PDF displays only your business name, logo, client details, line items, and payment terms.',
      },
    ],
    relatedLinks: [
      { label: 'Invoice Generator PDF', to: '/invoice-generator-pdf' },
      { label: 'Freelance Invoice Generator', to: '/freelance-invoice-generator' },
      { label: 'Dashboard Overview', to: '/dashboard' },
    ],
  },
  '/invoice-generator-pdf': {
    slug: '/invoice-generator-pdf',
    titleTag: 'Invoice Generator PDF – Instant A4 PDF Invoice Maker | InvoiceCraft',
    metaDescription:
      'Create and download crisp A4 PDF invoices online for free. Choose Simple, Modern, or Professional designs and export vector PDFs with one click.',
    keywords:
      'invoice generator pdf, create pdf invoice online, downloadable pdf invoice, a4 invoice pdf maker, free pdf billing template',
    kicker: 'A4 Print & PDF Export',
    h1: 'Invoice Generator PDF With Clean A4 Formatting',
    intro:
      'Download sharp, vector-crisp A4 PDF invoices ready to email to accounting departments or archive for bookkeeping—without bloated margins or clipped tables.',
    ctaLabel: 'Create & Download PDF Invoice',
    ctaTarget: '/#generator',
    sections: [
      {
        heading: 'Print-Engineered A4 Layout',
        body: 'InvoiceCraft uses dedicated @media print stylesheets calibrated for standard A4 paper (210mm × 297mm). Navigation sidebars, form inputs, and ad spaces are hidden automatically during export.',
      },
      {
        heading: 'Multi-Item Table Pagination',
        body: 'Longer invoices with dozens of deliverables repeat table headers across page breaks and keep totals summaries intact so lines never split awkwardly across pages.',
      },
      {
        heading: 'Consistent Light Paper Output',
        body: 'Even if you work in Dark Mode late at night, PDF exports always render on crisp white paper with high-contrast typography for clean printing and readability.',
      },
    ],
    checklist: [
      'True vector text selection inside exported PDFs',
      'Automatic Dark-to-Light conversion during PDF printing',
      'Table row break protection for multi-page invoices',
      'Export PDFs directly from Invoice History anytime',
    ],
    faqs: [
      {
        q: 'How do I save the invoice as a PDF file?',
        a: 'Click Download PDF, then choose "Save as PDF" (or "Microsoft Print to PDF") as the printer destination in your browser dialog.',
      },
      {
        q: 'Does PDF export work on mobile and tablets?',
        a: 'Yes. Both iOS Safari and Android Chrome support saving or sharing print layouts directly as PDF files.',
      },
    ],
    relatedLinks: [
      { label: 'Free Invoice Generator', to: '/free-invoice-generator' },
      { label: 'Free Receipt Generator', to: '/free-receipt-generator' },
      { label: 'Invoice History', to: '/invoices' },
    ],
  },
  '/freelance-invoice-generator': {
    slug: '/freelance-invoice-generator',
    titleTag: 'Freelance Invoice Generator – Simple Billing for Freelancers | InvoiceCraft',
    metaDescription:
      'Free freelance invoice generator for designers, developers, writers, and consultants. Bill hourly or fixed-scope projects, add payment terms, and download PDFs.',
    keywords:
      'freelance invoice generator, freelancer invoice template, contractor invoice maker, hourly billing invoice, self employed invoice pdf',
    kicker: 'For Independent Contractors',
    h1: 'Freelance Invoice Generator Built for Solo Billing',
    intro:
      'Spend less time formatting spreadsheets and more time shipping client work. Bill hourly retainers, milestone deliverables, and international clients in their preferred currency.',
    ctaLabel: 'Start Freelance Invoice',
    ctaTarget: '/#generator',
    sections: [
      {
        heading: 'Flexible Hourly & Project Line Items',
        body: 'Use quantities for billable hours or project milestones, enter your hourly or fixed rate, and let InvoiceCraft calculate every line total down to the cent.',
      },
      {
        heading: 'Clear Payment Instructions & Due Dates',
        body: 'Include wire transfer details, IBAN, Wise, or PayPal instructions alongside Net-14 or Net-30 payment terms so clients know exactly how and when to pay.',
      },
      {
        heading: 'Track Unpaid & Overdue Retainers',
        body: 'Save every sent invoice locally. InvoiceCraft flags overdue invoices automatically based on due date so you can follow up promptly from your Dashboard.',
      },
    ],
    checklist: [
      'Supports 12+ international currencies including USD, EUR, GBP, PKR, CAD, and AUD',
      'Pre-filled freelancer profile & payment instructions from Settings',
      'Automatic overdue detection when due dates pass',
      'One-click quote-to-invoice conversion via Quotation Generator',
    ],
    faqs: [
      {
        q: 'Can I bill international clients in different currencies?',
        a: 'Yes. Select the client currency on each invoice individually while keeping your preferred default currency in Settings.',
      },
      {
        q: 'How can I reuse last month’s retainer invoice?',
        a: 'Open Invoice History, click Duplicate on last month’s invoice, and InvoiceCraft generates a fresh invoice number and today’s issue date automatically.',
      },
    ],
    relatedLinks: [
      { label: 'Free Quotation Maker', to: '/free-quotation-maker' },
      { label: 'Discount Calculator', to: '/discount-calculator' },
      { label: 'Workspace Settings', to: '/settings' },
    ],
  },
  '/gst-invoice-generator': {
    slug: '/gst-invoice-generator',
    titleTag: 'GST Invoice Generator – Tax-Ready PDF Invoices & GSTIN | InvoiceCraft',
    metaDescription:
      'Create tax-compliant GST invoices online with your Tax ID / GSTIN, itemized tax calculations, and instant PDF download. Includes a free GST calculator.',
    keywords:
      'gst invoice generator, tax invoice maker, gst billing software free, gstin invoice template pdf, vat invoice generator',
    kicker: 'Tax & GST Billing',
    h1: 'GST Invoice Generator With Accurate Tax Calculations',
    intro:
      'Add your GSTIN or Tax Registration ID, apply custom GST or VAT percentages, and generate clean, itemized tax invoices ready for client accounting.',
    ctaLabel: 'Create GST Invoice',
    ctaTarget: '/#generator',
    sections: [
      {
        heading: 'Include Your Tax ID / GSTIN',
        body: 'Enter your GSTIN, VAT number, or EIN in the Business Details panel (or save it permanently in Settings) so it prints clearly in the invoice header.',
      },
      {
        heading: 'Transparent Discount-Before-Tax Math',
        body: 'When offering trade discounts, InvoiceCraft deducts the discount from the subtotal before computing GST on the net taxable amount.',
      },
      {
        heading: 'Pair With Our GST Breakdown Calculator',
        body: 'Need to extract embedded GST from a tax-inclusive quote or split CGST and SGST 50/50? Check exact figures with our companion GST Calculator before invoicing.',
      },
    ],
    checklist: [
      'Dedicated Tax / GST / VAT ID field in business header',
      'Supports any custom tax percentage (5%, 12%, 17%, 18%, 20%, etc.)',
      'Set a default GST rate in Settings for all new invoices',
      'Companion GST Inclusive/Exclusive & CGST/SGST Calculator',
    ],
    faqs: [
      {
        q: 'How is tax calculated when a discount is applied?',
        a: 'Discounts are subtracted from the subtotal first to establish the taxable value, and the tax percentage is then applied to that net taxable amount.',
      },
      {
        q: 'Can I calculate reverse GST from a total amount?',
        a: 'Yes. Open our GST Calculator and select "Remove GST (Inclusive)" to separate net base price and tax amount instantly.',
      },
    ],
    relatedLinks: [
      { label: 'Open GST Calculator', to: '/gst-calculator' },
      { label: 'Invoice Generator PDF', to: '/invoice-generator-pdf' },
      { label: 'Free Invoice Generator', to: '/free-invoice-generator' },
    ],
  },
  '/free-quotation-maker': {
    slug: '/free-quotation-maker',
    titleTag: 'Free Quotation Maker – Online Quote Generator & PDF Export | InvoiceCraft',
    metaDescription:
      'Build professional business quotations and price estimates online for free. Set validity dates, download A4 PDFs, and convert accepted quotes into invoices.',
    keywords:
      'free quotation maker, online quotation generator, business quote template pdf, estimate generator free, convert quote to invoice',
    kicker: 'Estimates & Proposals',
    h1: 'Free Quotation Maker With One-Click Invoice Conversion',
    intro:
      'Send structured project estimates with clear scope notes and validity dates, then turn approved quotes into numbered invoices without re-typing a single line item.',
    ctaLabel: 'Open Quotation Generator',
    ctaTarget: '/quotation-generator',
    sections: [
      {
        heading: 'Clear Validity Dates & Scope Notes',
        body: 'Every quotation includes an issue date, Valid Until date, itemized pricing, discounts, taxes, and dedicated scope/terms blocks so expectations stay aligned.',
      },
      {
        heading: 'Instant Quote-to-Invoice Handoff',
        body: 'Once your client approves the estimate, click "Convert to Invoice" to copy all business, client, item, and tax details into a fresh numbered invoice draft.',
      },
      {
        heading: 'Consistent Branding Across Documents',
        body: 'Your quotations share the same Simple, Modern, Professional, Classic, and Executive A4 designs and business logo as your final invoices.',
      },
    ],
    checklist: [
      'Custom QT numbering and Valid Until expiration date',
      'Save multiple quotations in browser storage',
      'One-click conversion into a ready-to-send invoice',
      'Direct A4 PDF download across all five designs',
    ],
    faqs: [
      {
        q: 'What happens when I convert a quotation to an invoice?',
        a: 'InvoiceCraft creates a new invoice with the next sequential invoice number, copies all items, client details, and taxes, and opens it in the Invoice Generator.',
      },
      {
        q: 'Does converting a quote delete the original quotation?',
        a: 'No. Your saved quotation remains in your quotation list for reference.',
      },
    ],
    relatedLinks: [
      { label: 'Open Quotation Generator', to: '/quotation-generator' },
      { label: 'Free Invoice Generator', to: '/free-invoice-generator' },
      { label: 'Discount Calculator', to: '/discount-calculator' },
    ],
  },
  '/free-receipt-generator': {
    slug: '/free-receipt-generator',
    titleTag: 'Free Receipt Generator – Printable Payment Receipt PDF | InvoiceCraft',
    metaDescription:
      'Create official payment receipts online for free. Record payment method, transaction reference, amount paid, and download A4 PDF receipts instantly.',
    keywords:
      'free receipt generator, payment receipt maker online, printable cash receipt pdf, digital receipt template, rent or service receipt',
    kicker: 'Payment Confirmations',
    h1: 'Free Receipt Generator for Instant Payment Proof',
    intro:
      'Provide clients and customers with clean, verifiable payment receipts listing payment date, method, transaction reference, and remaining balance.',
    ctaLabel: 'Open Receipt Generator',
    ctaTarget: '/receipt-generator',
    sections: [
      {
        heading: 'Complete Payment Audit Trail',
        body: 'Record whether a client paid via Bank Transfer, Card, Cash, PayPal, or Check, along with the exact transaction reference ID and payment date.',
      },
      {
        heading: 'Partial & Full Payment Support',
        body: 'Enter the itemized total and amount received—InvoiceCraft automatically displays both Amount Paid and any Balance Remaining on the printed receipt.',
      },
      {
        heading: 'Archive & Re-Print Anytime',
        body: 'Save issued receipts locally in your browser so you can pull up past payment confirmations whenever a client requests a copy.',
      },
    ],
    checklist: [
      'Supports Bank Transfer, Card, Cash, PayPal, and Check',
      'Displays Amount Paid and automatic Balance Remaining',
      'Includes transaction reference number & payment date',
      'Clean A4 PDF export with your business logo',
    ],
    faqs: [
      {
        q: 'What is the difference between an invoice and a receipt?',
        a: 'An invoice requests payment before funds are sent, whereas a receipt confirms payment has been received along with the payment method and date.',
      },
      {
        q: 'Can I issue a receipt for a partial deposit?',
        a: 'Yes. Enter the full project total in line items and set Amount Paid to the deposit received—the receipt will show the remaining balance automatically.',
      },
    ],
    relatedLinks: [
      { label: 'Open Receipt Generator', to: '/receipt-generator' },
      { label: 'Invoice Generator PDF', to: '/invoice-generator-pdf' },
      { label: 'Free Quotation Maker', to: '/free-quotation-maker' },
    ],
  },
};

export const SeoLandingPage: React.FC<{ routePath: string }> = ({ routePath }) => {
  const config = SEO_LANDING_CONFIGS[routePath] ?? SEO_LANDING_CONFIGS['/free-invoice-generator'];
  const { setEditingInvoiceId } = useAppStore();
  const { navigate } = useRouter();

  const schema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          name: config.h1,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'All',
          description: config.metaDescription,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
        {
          '@type': 'FAQPage',
          mainEntity: config.faqs.map((item) => ({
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
    [config]
  );

  useSeo({
    title: config.titleTag,
    description: config.metaDescription,
    keywords: config.keywords,
    breadcrumbLabel: config.h1,
    path: config.slug,
    schema,
  });

  const handleCta = () => {
    if (config.ctaTarget.startsWith('/#')) {
      setEditingInvoiceId(null);
      navigate(config.ctaTarget, { scrollTop: false });
    } else {
      navigate(config.ctaTarget);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-10">
      {/* Hero */}
      <section className="rounded-2xl border border-slate-200 bg-white px-6 py-10 sm:px-10 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">{config.kicker}</p>
        <h1
          className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
          style={{ textWrap: 'balance' }}
        >
          {config.h1}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {config.intro}
        </p>
        <div className="mt-7">
          <button
            type="button"
            onClick={handleCta}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <span>{config.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      <AdSlot slotName={`seo-${config.slug.replace('/', '')}`} />

      {/* Editorial Content */}
      <section className="space-y-6">
        {config.sections.map((sec) => (
          <article
            key={sec.heading}
            className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {sec.heading}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {sec.body}
            </p>
          </article>
        ))}
      </section>

      {/* Checklist */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Key Capabilities Included
        </h2>
        <ul className="mt-4 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
          {config.checklist.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQs */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Common Questions
        </h2>
        <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
          {config.faqs.map((faq, idx) => (
            <div key={faq.q} className={idx > 0 ? 'pt-4 mt-4' : ''}>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{faq.q}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Links */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            Explore Related Tools
          </h2>
          <div className="mt-2 flex flex-wrap gap-4 text-sm font-medium text-blue-600 dark:text-blue-400">
            {config.relatedLinks.map((lnk) => (
              <Link key={lnk.to} to={lnk.to} className="hover:underline">
                {lnk.label}
              </Link>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={handleCta}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700"
        >
          <span>Launch Tool</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </section>
    </div>
  );
};
