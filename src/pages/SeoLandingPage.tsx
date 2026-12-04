import React, { useMemo } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useAppStore } from '../context/AppContext';
import { SITE_ORIGIN, useSeo } from '../hooks/useSeo';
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
  instructions: { title: string; detail: string }[];
  sections: { heading: string; body: string }[];
  checklist: string[];
  faqs: { q: string; a: string }[];
  relatedLinks: { label: string; to: string }[];
}

export const SEO_LANDING_CONFIGS: Record<string, SeoLandingConfig> = {
  '/free-invoice-generator': {
    slug: '/free-invoice-generator',
    titleTag: 'Free Invoice Generator – Create & Download Invoices | InvoiceGenTool',
    metaDescription:
      'Use our free invoice generator to create unlimited, itemized client invoices with logos, taxes, and discounts. Save locally and export PDFs with no signup.',
    keywords:
      'free invoice generator, invoice generator free, create invoice online free, no signup invoice generator, free billing tool',
    kicker: 'Zero-Registration Billing Workspace',
    h1: 'Free Invoice Generator With Zero Sign-Up',
    intro:
      'Create unlimited client invoices in minutes without registering an account, entering card details, or running into monthly document caps. InvoiceGenTool runs directly in your browser.',
    ctaLabel: 'Open Free Invoice Generator',
    ctaTarget: '/#generator',
    instructions: [
      {
        title: '1. Add Business & Client Info',
        detail:
          'Enter your company name, optional logo, contact info, and client billing address—or load saved defaults from Settings.',
      },
      {
        title: '2. Itemize Work & Rates',
        detail:
          'Add service or product rows with quantities and unit prices, then set any discount or tax percentage.',
      },
      {
        title: '3. Export Your A4 PDF',
        detail:
          'Review the live A4 preview, save to your browser history if needed, and click Download PDF with zero watermarks.',
      },
    ],
    sections: [
      {
        heading: 'Built for Speed Without Account Friction',
        body: 'Many billing platforms lock PDF downloads or custom logos behind paid plans. InvoiceGenTool opens straight into a structured invoice editor paired with a live A4 preview so you can finish billing between client tasks.',
      },
      {
        heading: 'Automatic Totals, Taxes & Currency Formatting',
        body: 'Add as many line items as your project requires. Subtotal, percentage or fixed-amount discounts, and tax percentages calculate accurately in USD, EUR, GBP, PKR, INR, CAD, AUD, AED, and more.',
      },
      {
        heading: 'Reusable Defaults & Local Invoice History',
        body: 'Store your logo, payment instructions, terms, and numbering sequence once in Settings. Saved invoices stay searchable in your browser so you can duplicate recurring bills or update payment statuses anytime.',
      },
    ],
    checklist: [
      'No registration, watermarks, or monthly document limits',
      'Five switchable A4 designs: Simple, Modern, Professional, Classic, Executive',
      'Local browser history with Paid, Unpaid, and Overdue status filters',
      'One-click invoice duplication with automatic sequential numbering',
    ],
    faqs: [
      {
        q: 'Are there any limits on how many free invoices I can create?',
        a: 'No. Because documents are generated and stored locally in your browser, you can create, edit, duplicate, and export as many invoices as you need.',
      },
      {
        q: 'Will an InvoiceGenTool watermark appear on my downloaded invoice?',
        a: 'Never. Your exported PDF displays only your own business name, logo, client information, line items, and payment instructions.',
      },
    ],
    relatedLinks: [
      { label: 'Online Invoice Maker', to: '/online-invoice-maker' },
      { label: 'PDF Invoice Generator', to: '/pdf-invoice-generator' },
      { label: 'How to Create an Invoice Online for Free', to: '/resources/how-to-create-an-invoice-online-for-free' },
    ],
  },
  '/online-invoice-maker': {
    slug: '/online-invoice-maker',
    titleTag: 'Online Invoice Maker – Create Invoices in Your Browser | InvoiceGenTool',
    metaDescription:
      'Build custom client bills fast with our online invoice maker. Edit line items live, pick a template and accent color, and export clean PDFs without installing software.',
    keywords:
      'online invoice maker, free invoice maker, online invoice generator, create invoice online, web invoice creator',
    kicker: 'Browser-Based Invoice Builder',
    h1: 'Online Invoice Maker for Fast Browser Billing',
    intro:
      'Skip desktop spreadsheets and formatting headaches. InvoiceGenTool lets you assemble, preview, and download clean invoices from any modern desktop or mobile browser.',
    ctaLabel: 'Launch Online Invoice Maker',
    ctaTarget: '/#generator',
    instructions: [
      {
        title: '1. Pick Your Design Variant',
        detail:
          'Choose from Simple, Modern, Professional, Classic, or Executive layouts and select a brand accent color.',
      },
      {
        title: '2. Fill In Dates & Line Items',
        detail:
          'Set your invoice number, issue date, due date, currency, and itemized charges while watching totals update live.',
      },
      {
        title: '3. Save or Download Instantly',
        detail:
          'Save drafts locally in Invoice History for future edits or export an email-ready A4 PDF in one click.',
      },
    ],
    sections: [
      {
        heading: 'Side-by-Side Live Preview While You Type',
        body: 'Instead of editing blind spreadsheet cells and hoping the print layout fits on one page, InvoiceGenTool updates a proportional A4 sheet alongside your form inputs on desktop and via a dedicated Preview toggle on mobile.',
      },
      {
        heading: 'Reorderable Line Items & Flexible Discounts',
        body: 'Move line items up or down to organize project phases clearly, apply percentage or fixed discounts before tax, and add custom payment notes for bank transfers, PayPal, or wire instructions.',
      },
      {
        heading: 'Works Seamlessly With Quotations & Receipts',
        body: 'Need to send an estimate before starting work? Create a quote in our Quotation Generator and convert approved estimates directly into numbered invoices without re-typing.',
      },
    ],
    checklist: [
      'Works on Windows, macOS, Linux, iOS, and Android browsers',
      'Instant theme switching between Light Mode and Dark Mode',
      'Reorder line items cleanly with up/down controls',
      'Companion Quotation Generator and Receipt Generator included',
    ],
    faqs: [
      {
        q: 'Do I need to install any software or browser extension?',
        a: 'No. InvoiceGenTool runs completely inside your web browser with zero downloads or plugins required.',
      },
      {
        q: 'Can I switch templates after entering my invoice details?',
        a: 'Yes. You can switch between Simple, Modern, Professional, Classic, and Executive layouts anytime without losing any entered text or numbers.',
      },
    ],
    relatedLinks: [
      { label: 'Free Invoice Generator', to: '/free-invoice-generator' },
      { label: 'Professional Invoice Generator', to: '/professional-invoice-generator' },
      { label: 'Quotation Generator', to: '/quotation-generator' },
    ],
  },
  '/pdf-invoice-generator': {
    slug: '/pdf-invoice-generator',
    titleTag: 'PDF Invoice Generator – Download A4 PDF Invoices | InvoiceGenTool',
    metaDescription:
      'Generate and download crisp A4 PDF invoices online for free. Choose a template, enter line items and taxes, and export vector PDFs ready to email.',
    keywords:
      'pdf invoice generator, download invoice pdf, generate invoice pdf online, a4 pdf invoice maker, printable pdf invoice',
    kicker: 'Vector A4 PDF Export',
    h1: 'PDF Invoice Generator With Crisp A4 Formatting',
    intro:
      'Create sharp, vector-text A4 PDF invoices ready to attach to client emails or store in bookkeeping folders—without broken page breaks or clipped columns.',
    ctaLabel: 'Generate & Download PDF Invoice',
    ctaTarget: '/#generator',
    instructions: [
      {
        title: '1. Complete Invoice Fields',
        detail:
          'Fill in your business info, client billing block, invoice number, currency, and itemized rows.',
      },
      {
        title: '2. Verify Layout on Live Sheet',
        detail:
          'Confirm alignment, uploaded logo clarity, tax breakdown, and payment instructions on the A4 preview.',
      },
      {
        title: '3. Click Download PDF or Print',
        detail:
          'Click Download PDF to save a named A4 PDF file directly, or use Print for native browser PDF saving.',
      },
    ],
    sections: [
      {
        heading: 'Direct Vector PDF Generation in Your Browser',
        body: 'When you click Download PDF, InvoiceGenTool builds a genuine A4 (210mm × 297mm) PDF document with selectable text, crisp borders, and automatically embedded PNG/JPG/WebP/SVG logos—without sending your document to an external PDF server.',
      },
      {
        heading: 'Clean Multi-Page Pagination & Print Rules',
        body: 'Longer invoices with many line items automatically flow onto additional pages with repeated table headers, while totals blocks stay grouped so numbers never split awkwardly.',
      },
      {
        heading: 'Always Light Paper Output—Even in Dark Mode',
        body: 'Working at night in Dark Mode will never darken your client document. Both direct PDF downloads and browser printouts render cleanly on white paper with high-contrast typography.',
      },
    ],
    checklist: [
      'Direct A4 PDF file download named after your invoice number',
      'True selectable text—not blurry low-resolution screenshots',
      'Automatic Dark-to-Light conversion on PDF export and print',
      'Download PDFs anytime from saved Invoice History',
    ],
    faqs: [
      {
        q: 'How are downloaded PDF files named?',
        a: 'Each PDF file is automatically named using your invoice, quotation, or receipt number (for example, INV-2026-0001.pdf) so files stay organized.',
      },
      {
        q: 'Can I re-download a PDF for an older invoice later?',
        a: 'Yes. Any invoice saved to your local Invoice History can be previewed, printed, or exported as a PDF again anytime.',
      },
    ],
    relatedLinks: [
      { label: 'How to Generate and Download an Invoice PDF', to: '/resources/how-to-generate-and-download-an-invoice-pdf' },
      { label: 'Free Invoice Generator', to: '/free-invoice-generator' },
      { label: 'Receipt Generator', to: '/receipt-generator' },
    ],
  },
  '/invoice-generator-for-freelancers': {
    slug: '/invoice-generator-for-freelancers',
    titleTag: 'Invoice Generator for Freelancers – Solo Billing | InvoiceGenTool',
    metaDescription:
      'Simple invoice generator for freelancers, designers, developers, writers, and consultants. Bill hourly or fixed projects in multiple currencies and download PDFs.',
    keywords:
      'invoice generator for freelancers, simple invoice generator for freelancers, freelance invoice maker, contractor invoice generator, hourly invoice template',
    kicker: 'Built for Independent Contractors',
    h1: 'Simple Invoice Generator for Freelancers',
    intro:
      'Spend less time wrestling with invoice spreadsheets and more time on billable work. Bill hourly time logs, project milestones, and international clients in their preferred currency.',
    ctaLabel: 'Create Freelance Invoice',
    ctaTarget: '/#generator',
    instructions: [
      {
        title: '1. Save Your Freelancer Profile',
        detail:
          'Store your name, logo, bank/Wise/PayPal instructions, and Net-14 or Net-30 terms once in Settings.',
      },
      {
        title: '2. Bill Hours or Milestones',
        detail:
          'Enter billable hours under Qty and your hourly rate under Unit Price—or use Qty 1 for fixed-scope deliverables.',
      },
      {
        title: '3. Track & Duplicate Retainers',
        detail:
          'Save each invoice locally to monitor Unpaid and Overdue items, then duplicate monthly retainers in one click.',
      },
    ],
    sections: [
      {
        heading: 'Flexible Hourly & Fixed-Price Line Items',
        body: 'Whether you charge by the hour, per deliverable, or on monthly retainer, InvoiceGenTool multiplies decimal quantities and unit rates accurately and summarizes everything clearly for client approval.',
      },
      {
        heading: 'Multi-Currency Support for Global Clients',
        body: 'Switch any invoice between USD, EUR, GBP, CAD, AUD, PKR, INR, AED, and more while keeping your primary default currency saved in Workspace Settings.',
      },
      {
        heading: 'Clear Payment Instructions & Due Date Tracking',
        body: 'Add wire details, IBAN, or payment link notes directly on the invoice, and let InvoiceGenTool automatically flag past-due unpaid invoices in your local history.',
      },
    ],
    checklist: [
      'Supports 12+ international currencies for cross-border freelance work',
      'One-click loading of saved freelancer profile and payment details',
      'Automatic overdue status detection based on due dates',
      'One-click quote-to-invoice conversion via Quotation Generator',
    ],
    faqs: [
      {
        q: 'Can I bill different clients in different currencies?',
        a: 'Yes. You can choose the currency individually on each invoice while keeping your preferred default currency in Settings.',
      },
      {
        q: 'How can I reuse last month’s retainer invoice quickly?',
        a: 'Open Invoice History, click Duplicate on a previous invoice, and InvoiceGenTool assigns a fresh sequential number and current issue date automatically.',
      },
    ],
    relatedLinks: [
      { label: 'How to Create an Invoice for Freelancers', to: '/resources/how-to-create-an-invoice-for-freelancers' },
      { label: 'Quotation Generator', to: '/quotation-generator' },
      { label: 'Discount Calculator', to: '/discount-calculator' },
    ],
  },
  '/invoice-generator-for-small-business': {
    slug: '/invoice-generator-for-small-business',
    titleTag: 'Invoice Generator for Small Business – Free Billing | InvoiceGenTool',
    metaDescription:
      'Create branded business invoices online for free. Include your logo, tax ID, custom numbering, discounts, and payment terms, then download A4 PDFs.',
    keywords:
      'invoice generator for small business, business invoice generator, create business invoice online, generate invoice for small business, small business billing tool',
    kicker: 'Small Business & Agency Billing',
    h1: 'Business Invoice Generator for Small Teams',
    intro:
      'Keep client billing consistent, accurate, and organized without paying per-seat SaaS subscriptions. Built for studios, trades, consultants, and growing small businesses.',
    ctaLabel: 'Create Business Invoice',
    ctaTarget: '/#generator',
    instructions: [
      {
        title: '1. Configure Company Branding',
        detail:
          'Upload your company logo, enter your registered business address and Tax/EIN/VAT ID, and set your numbering format.',
      },
      {
        title: '2. Build Itemized Client Bills',
        detail:
          'Add products or services, apply trade discounts (percentage or fixed), and include applicable sales tax or GST.',
      },
      {
        title: '3. Manage Estimates, Bills & Receipts',
        detail:
          'Send quotes first with Quotation Generator, convert accepted quotes to invoices, and issue receipts once paid.',
      },
    ],
    sections: [
      {
        heading: 'Consistent Numbering & Reusable Terms',
        body: 'Configure custom invoice numbering patterns using tokens like {YYYY}, {MM}, and {NNNN} in Settings so every issued document follows your bookkeeping convention automatically.',
      },
      {
        heading: 'Complete Quote-to-Receipt Document Workflow',
        body: 'Small businesses often need more than a single invoice form. InvoiceGenTool connects quotations, itemized invoices, and payment receipts under one unified template system.',
      },
      {
        heading: 'Local Revenue & Status Visibility',
        body: 'Review paid, unpaid, and overdue invoice counts and multi-currency totals in your local Dashboard, and filter Invoice History by customer name or invoice number anytime.',
      },
    ],
    checklist: [
      'Customizable invoice numbering patterns ({YYYY}, {MM}, {NNNN})',
      'Dedicated Business Tax ID / GSTIN / EIN field in invoice header',
      'Unified templates across Quotations, Invoices, and Receipts',
      'Full client data ownership in browser LocalStorage',
    ],
    faqs: [
      {
        q: 'Can I set default terms and payment instructions for every business invoice?',
        a: 'Yes. Save your default bank instructions, payment terms, tax rate, and business address in Settings so every new invoice starts pre-filled.',
      },
      {
        q: 'How should my business back up invoices stored in the browser?',
        a: 'Because InvoiceGenTool stores records in browser LocalStorage, we recommend downloading and archiving the exported PDF for every finalized client invoice.',
      },
    ],
    relatedLinks: [
      { label: 'How Small Businesses Can Manage Invoices', to: '/resources/how-small-businesses-can-manage-invoices' },
      { label: 'Professional Invoice Generator', to: '/professional-invoice-generator' },
      { label: 'GST Invoice Generator', to: '/gst-invoice-generator' },
    ],
  },
  '/professional-invoice-generator': {
    slug: '/professional-invoice-generator',
    titleTag: 'Professional Invoice Generator – Custom Templates | InvoiceGenTool',
    metaDescription:
      'Create polished, client-ready invoices with five customizable A4 templates, custom accent colors, business logos, and clean PDF export using InvoiceGenTool.',
    keywords:
      'professional invoice generator, custom invoice generator, create professional invoice online free, download professional invoice template, modern invoice maker',
    kicker: 'Polished Client Presentation',
    h1: 'Professional Invoice Generator & Custom Templates',
    intro:
      'First impressions matter when requesting payment. Choose from five clean A4 invoice layouts, apply your brand accent color, upload your logo, and export crisp PDFs.',
    ctaLabel: 'Customize Professional Invoice',
    ctaTarget: '/#generator',
    instructions: [
      {
        title: '1. Select One of Five Templates',
        detail:
          'Compare Simple, Modern, Professional, Classic, and Executive layouts live with one click.',
      },
      {
        title: '2. Apply Logo & Brand Color',
        detail:
          'Upload your crisp company logo and pick from Cobalt Blue, Slate Charcoal, Emerald, Indigo, or Crimson accents.',
      },
      {
        title: '3. Finalize Payment Terms & Export',
        detail:
          'Add clear payment instructions, due dates, and itemized descriptions, then download your A4 PDF.',
      },
    ],
    sections: [
      {
        heading: 'Five Distinct A4 Layouts for Different Industries',
        body: 'Use Modern or Executive with your brand accent color for creative and consulting agencies, Professional with its dark header band for corporate B2B billing, Classic for formal legal/financial borders, or Simple for minimalist clarity.',
      },
      {
        heading: 'Precision Typography & Tabular Numbers',
        body: 'Every template aligns quantities, unit prices, discounts, taxes, and totals cleanly so accounting teams can scan and approve your invoice without confusion.',
      },
      {
        heading: 'Zero Third-Party Branding',
        body: 'Your clients see your business identity—never promotional badges, watermarks, or distracting footer ads inside the exported PDF.',
      },
    ],
    checklist: [
      'Five production-tested A4 designs: Simple, Modern, Professional, Classic, Executive',
      'Five curated accent colors for Modern and Executive layouts',
      'Automatic image resizing for uploaded PNG, JPG, SVG, or WebP logos',
      'Clean hierarchy for Business Info, Bill To, Line Items, Taxes, and Terms',
    ],
    faqs: [
      {
        q: 'Which template should I pick for corporate B2B clients?',
        a: 'Professional (featuring a dark slate header banner) and Classic (with a structured formal border) are ideal for corporate, legal, and enterprise procurement departments.',
      },
      {
        q: 'What logo file formats are supported?',
        a: 'You can upload PNG, JPG, WebP, or SVG logos up to 2 MB. Raster logos are gently optimized automatically for crisp PDF output.',
      },
    ],
    relatedLinks: [
      { label: 'How to Create Professional Business Invoices', to: '/resources/how-to-create-professional-business-invoices' },
      { label: 'PDF Invoice Generator', to: '/pdf-invoice-generator' },
      { label: 'Online Invoice Maker', to: '/online-invoice-maker' },
    ],
  },
  '/gst-invoice-generator': {
    slug: '/gst-invoice-generator',
    titleTag: 'GST Invoice Generator – Tax-Ready PDF Invoices & GSTIN | InvoiceGenTool',
    metaDescription:
      'Create tax-ready GST invoices online with your Tax ID or GSTIN, itemized tax calculations, and instant PDF download. Paired with our free GST Calculator.',
    keywords:
      'gst invoice generator, tax invoice maker, gstin invoice template pdf, vat invoice generator, sales tax invoice online',
    kicker: 'Tax & GST Billing',
    h1: 'GST Invoice Generator With Accurate Tax Math',
    intro:
      'Include your GSTIN, VAT number, or EIN, apply custom tax percentages after discounts, and export clean itemized tax invoices ready for client bookkeeping.',
    ctaLabel: 'Create GST Invoice',
    ctaTarget: '/#generator',
    instructions: [
      {
        title: '1. Enter Your Tax ID / GSTIN',
        detail:
          'Fill in the Tax / GST / VAT ID field in Business Details (or save it permanently in Settings).',
      },
      {
        title: '2. Set Your Tax Percentage',
        detail:
          'Enter any custom tax rate such as 5%, 12%, 17%, 18%, or 20% under Taxes, Discounts & Notes.',
      },
      {
        title: '3. Verify & Download PDF',
        detail:
          'Confirm net subtotal, discount, tax amount, and grand total in the live sheet, then click Download PDF.',
      },
    ],
    sections: [
      {
        heading: 'Include Your Tax Registration Number',
        body: 'Add your GSTIN, VAT, or EIN registration ID once in Settings or per invoice so it prints clearly inside your business header block.',
      },
      {
        heading: 'Transparent Discount-Before-Tax Calculations',
        body: 'When applying trade discounts, InvoiceGenTool subtracts the discount from the subtotal first and calculates tax accurately on the net taxable balance.',
      },
      {
        heading: 'Verify Numbers With Our GST Calculator',
        body: 'Need to extract embedded GST from a tax-inclusive quote or view a 50/50 CGST and SGST breakdown? Open our companion GST Calculator in one click.',
      },
    ],
    checklist: [
      'Dedicated Tax / GST / VAT ID field printed in invoice header',
      'Supports any custom tax percentage with automatic rounding',
      'Save a default tax percentage in Workspace Settings',
      'Companion GST Inclusive/Exclusive & CGST/SGST Calculator',
    ],
    faqs: [
      {
        q: 'How is tax calculated when a discount is applied?',
        a: 'Discounts are deducted from the subtotal first to determine the net taxable amount, and the tax rate is then applied to that net balance.',
      },
      {
        q: 'Can I extract GST from a tax-inclusive amount?',
        a: 'Yes. Use our GST Calculator in Remove GST (Inclusive) mode to separate the base amount and embedded tax before entering net prices on your invoice.',
      },
    ],
    relatedLinks: [
      { label: 'Open GST Calculator', to: '/gst-calculator' },
      { label: 'How to Calculate Invoice Totals', to: '/resources/how-to-calculate-invoice-totals' },
      { label: 'PDF Invoice Generator', to: '/pdf-invoice-generator' },
    ],
  },
  '/free-quotation-maker': {
    slug: '/free-quotation-maker',
    titleTag: 'Free Quotation Maker – Online Quote Generator & PDF | InvoiceGenTool',
    metaDescription:
      'Build professional project quotations and business estimates online for free. Set validity dates, download A4 PDFs, and convert approved quotes into invoices.',
    keywords:
      'free quotation maker, online quotation generator, business quote template pdf, estimate generator free, convert quote to invoice',
    kicker: 'Estimates & Project Proposals',
    h1: 'Free Quotation Maker With One-Click Invoice Conversion',
    intro:
      'Send structured project estimates with clear scope notes and Valid Until dates, then convert approved quotes into numbered invoices without re-entering line items.',
    ctaLabel: 'Open Quotation Generator',
    ctaTarget: '/quotation-generator',
    instructions: [
      {
        title: '1. Enter Business & Prospect Info',
        detail:
          'Add your company details, uploaded logo, and prospective client name or company.',
      },
      {
        title: '2. Set Validity Date & Deliverables',
        detail:
          'Specify the quote Valid Until date, itemized deliverables, discounts, taxes, and scope notes.',
      },
      {
        title: '3. Export PDF or Convert to Invoice',
        detail:
          'Download an A4 quotation PDF to send for approval, then click Convert to Invoice when accepted.',
      },
    ],
    sections: [
      {
        heading: 'Clear Validity Dates & Scope Expectations',
        body: 'Every quotation includes an issue date, Valid Until date, itemized pricing, tax/discount math, and dedicated scope and terms blocks so expectations stay aligned before work begins.',
      },
      {
        heading: 'Instant Quote-to-Invoice Conversion',
        body: 'Once a client accepts your quotation, click Convert to Invoice to copy all business info, client details, line items, and tax rates into a fresh numbered invoice draft.',
      },
      {
        heading: 'Consistent Branding Across Every Document',
        body: 'Quotations use the same five A4 layouts and accent colors as your invoices and receipts.',
      },
    ],
    checklist: [
      'Custom QT numbering and Valid Until expiration date',
      'Save multiple quotations locally in your browser',
      'One-click conversion into a numbered invoice',
      'Direct A4 PDF download across all five layouts',
    ],
    faqs: [
      {
        q: 'What happens when I convert a quotation to an invoice?',
        a: 'InvoiceGenTool creates a new invoice with the next sequential invoice number, copies all items, client info, and tax settings, and opens it in the Invoice Generator.',
      },
      {
        q: 'Does converting a quote delete the original quotation?',
        a: 'No. Your saved quotation stays intact in your Saved Quotations list for reference.',
      },
    ],
    relatedLinks: [
      { label: 'Open Quotation Generator', to: '/quotation-generator' },
      { label: 'Free Invoice Generator', to: '/free-invoice-generator' },
      { label: 'Invoice vs Receipt: Key Differences', to: '/resources/invoice-vs-receipt-key-differences' },
    ],
  },
  '/free-receipt-generator': {
    slug: '/free-receipt-generator',
    titleTag: 'Free Receipt Generator – Printable Payment Receipt PDF | InvoiceGenTool',
    metaDescription:
      'Create official payment receipts online for free with InvoiceGenTool. Record payment method, transaction reference, and amount paid, then download A4 PDFs.',
    keywords:
      'free receipt generator, payment receipt maker online, printable receipt pdf, digital receipt template, customer payment receipt',
    kicker: 'Payment Confirmations',
    h1: 'Free Receipt Generator for Instant Payment Proof',
    intro:
      'Give clients and customers clear payment confirmation receipts listing payment date, payment method, transaction reference ID, and any remaining balance.',
    ctaLabel: 'Open Receipt Generator',
    ctaTarget: '/receipt-generator',
    instructions: [
      {
        title: '1. Enter Issuer & Payer Details',
        detail:
          'Fill in your business info and who the payment was received from.',
      },
      {
        title: '2. Record Method & Amount Paid',
        detail:
          'Select Bank Transfer, Card, Cash, PayPal, or Check, enter any reference ID, and set the Amount Paid.',
      },
      {
        title: '3. Save or Export Receipt PDF',
        detail:
          'Save the receipt locally for your records and download an A4 PDF copy for your customer.',
      },
    ],
    sections: [
      {
        heading: 'Complete Payment Audit Trail',
        body: 'Document how and when funds were received—including Bank Transfer, Credit/Debit Card, Cash, PayPal/Online, or Check—alongside the exact transaction reference number.',
      },
      {
        heading: 'Supports Full & Partial Deposit Payments',
        body: 'Enter the full service breakdown in line items and set Amount Paid to the deposit or full settlement received. InvoiceGenTool calculates Balance Remaining automatically.',
      },
      {
        heading: 'Archive & Re-Print Anytime',
        body: 'Saved receipts remain accessible in browser storage whenever a client requests a duplicate confirmation.',
      },
    ],
    checklist: [
      'Supports Bank Transfer, Card, Cash, PayPal, and Check',
      'Shows Amount Paid and automatic Balance Remaining',
      'Includes transaction reference number and payment date',
      'Clean A4 PDF download with your business logo',
    ],
    faqs: [
      {
        q: 'What is the difference between an invoice and a receipt?',
        a: 'An invoice requests payment before funds are sent, while a receipt confirms payment has been received along with the payment date and method.',
      },
      {
        q: 'Can I issue a receipt for a partial upfront deposit?',
        a: 'Yes. Enter the full itemized total and set Amount Paid to the deposit amount—the receipt automatically shows the remaining balance.',
      },
    ],
    relatedLinks: [
      { label: 'Open Receipt Generator', to: '/receipt-generator' },
      { label: 'Invoice vs Receipt: Key Differences', to: '/resources/invoice-vs-receipt-key-differences' },
      { label: 'PDF Invoice Generator', to: '/pdf-invoice-generator' },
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
          url: `${SITE_ORIGIN}${config.slug}`,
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
          '@type': 'HowTo',
          name: `How to Use ${config.h1}`,
          step: config.instructions.map((step, idx) => ({
            '@type': 'HowToStep',
            position: idx + 1,
            name: step.title,
            text: step.detail,
          })),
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
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCta}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <span>{config.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <Link
            to="/resources"
            className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Read Invoicing Guides
          </Link>
        </div>
      </section>

      {/* Practical Instructions */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Step-by-Step Instructions
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          {config.instructions.map((step) => (
            <div key={step.title} className="space-y-1.5">
              <h3 className="font-display text-sm font-semibold text-blue-600 dark:text-blue-400">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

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
          Key Features Included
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
          Frequently Asked Questions
        </h2>
        <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
          {config.faqs.map((faq, idx) => (
            <div key={faq.q} className={idx > 0 ? 'mt-4 pt-4' : ''}>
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
            Explore Related Tools &amp; Guides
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
