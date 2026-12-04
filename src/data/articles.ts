export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  exampleBox?: {
    title: string;
    lines: string[];
  };
}

export interface GuideArticle {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string;
  category: 'Getting Started' | 'Freelancers' | 'Small Business' | 'Billing Math';
  readTime: string;
  publishedDate: string;
  summary: string;
  sections: ArticleSection[];
  ctaLabel: string;
  ctaTo: string;
  relatedLinks: { label: string; to: string }[];
}

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    slug: 'how-to-create-an-invoice-online-for-free',
    title: 'How to Create an Invoice Online for Free',
    seoTitle: 'How to Create an Invoice Online for Free – Step-by-Step | InvoiceGenTool',
    metaDescription:
      'Learn how to create a professional invoice online for free without spreadsheets or account sign-ups. Follow our practical checklist and download an A4 PDF.',
    keywords:
      'how to create an invoice online for free, free online invoice tutorial, make invoice without signup',
    category: 'Getting Started',
    readTime: '4 min read',
    publishedDate: '2026-12-03',
    summary:
      'A step-by-step walkthrough for assembling an accurate, client-ready invoice in your browser and exporting it as a clean PDF.',
    sections: [
      {
        heading: 'Why Browser-Based Invoice Makers Beat Spreadsheets',
        paragraphs: [
          'Building invoices manually in Word or Excel often leads to broken table widths, accidental formula overwrites, and inconsistent numbering across months. A dedicated online invoice generator separates data entry from A4 print formatting so every document looks consistent.',
          'With InvoiceGenTool, you can start typing immediately without registering an account or uploading client records to a cloud server.',
        ],
      },
      {
        heading: 'Step-by-Step: Creating Your Invoice in Under Two Minutes',
        paragraphs: [
          'Open the Invoice Generator and pick one of the five A4 layouts (Simple, Modern, Professional, Classic, or Executive). Then complete each section in order:',
        ],
        bullets: [
          'Add your business name, optional logo (PNG, JPG, WebP, or SVG), contact email, and Tax/GST ID if applicable.',
          'Fill in your client’s name, company name, and billing address under Bill To.',
          'Confirm the unique invoice number, issue date, due date, and billing currency.',
          'Add line items with clear descriptions, quantities, and unit prices—totals update automatically.',
          'Enter any applicable discount and tax percentage, plus bank transfer or payment instructions.',
        ],
        exampleBox: {
          title: 'Example Line Item Format',
          lines: [
            'UI Design & Landing Page Prototype | Qty: 1 | Unit Price: $1,200.00 | Amount: $1,200.00',
            'Responsive Front-End Revisions | Qty: 4 hrs | Unit Price: $75.00 | Amount: $300.00',
            'Subtotal: $1,500.00 | Tax (0%): $0.00 | Total Due: $1,500.00',
          ],
        },
      },
      {
        heading: 'Saving and Exporting Your Final PDF',
        paragraphs: [
          'Click Save Invoice to store the draft in your browser’s local Invoice History so you can edit or duplicate it next month. Click Download PDF to save an A4 PDF file named after your invoice number, ready to attach to your client email.',
        ],
      },
    ],
    ctaLabel: 'Open Free Invoice Generator',
    ctaTo: '/#generator',
    relatedLinks: [
      { label: 'Free Invoice Generator', to: '/free-invoice-generator' },
      { label: 'What Information Should an Invoice Include?', to: '/resources/what-information-should-an-invoice-include' },
      { label: 'How to Generate and Download an Invoice PDF', to: '/resources/how-to-generate-and-download-an-invoice-pdf' },
    ],
  },
  {
    slug: 'what-information-should-an-invoice-include',
    title: 'What Information Should an Invoice Include?',
    seoTitle: 'What Information Should an Invoice Include? Complete Checklist | InvoiceGenTool',
    metaDescription:
      'Review every essential field an invoice needs—from unique invoice numbers and due dates to itemized pricing, tax IDs, and clear payment instructions.',
    keywords:
      'what information should an invoice include, invoice checklist, mandatory invoice fields, parts of an invoice',
    category: 'Getting Started',
    readTime: '5 min read',
    publishedDate: '2026-12-03',
    summary:
      'Missing fields delay client payouts. Use this field-by-field checklist to make sure every invoice passes accounting review on the first try.',
    sections: [
      {
        heading: '1. Clear Document Label and Unique Invoice Number',
        paragraphs: [
          'Every billing document should clearly display the word "INVOICE" at the top alongside a unique sequential number (such as INV-2026-0014). Accounts payable teams rely on this ID to match payments and prevent duplicate payouts.',
        ],
      },
      {
        heading: '2. Seller and Buyer Identification',
        paragraphs: [
          'Include both who is requesting payment and who is responsible for paying:',
        ],
        bullets: [
          'Your legal business name or freelancer full name, address, email, and phone number.',
          'Your Tax ID, GSTIN, VAT number, or EIN if required in your jurisdiction.',
          'Client contact person, company name, and billing address.',
        ],
      },
      {
        heading: '3. Issue Date, Due Date, and Payment Instructions',
        paragraphs: [
          'Avoid vague phrases like "Due upon receipt" when billing corporate clients—specify an exact calendar due date (for example, 14 or 30 days after the issue date). Pair that date with actionable payment instructions such as bank account details, IBAN, or your preferred payment method.',
        ],
        exampleBox: {
          title: 'Sample Payment Terms & Instructions Block',
          lines: [
            'Issue Date: Dec 3, 2026  |  Due Date: Dec 17, 2026 (Net 14)',
            'Payment Instructions: ACH / Wire to Acme Studio LLC — Reference INV-2026-0014 in transfer memo.',
          ],
        },
      },
      {
        heading: '4. Itemized Breakdown and Tax Summary',
        paragraphs: [
          'List each deliverable or hour block separately with quantity, unit price, and line total, followed by subtotal, any discount, tax percentage and tax amount, and the final grand total in the agreed currency.',
        ],
      },
    ],
    ctaLabel: 'Create a Complete Invoice Now',
    ctaTo: '/#generator',
    relatedLinks: [
      { label: 'What Is an Invoice Number?', to: '/resources/what-is-an-invoice-number' },
      { label: 'Professional Invoice Generator', to: '/professional-invoice-generator' },
      { label: 'Common Invoice Mistakes to Avoid', to: '/resources/common-invoice-mistakes-to-avoid' },
    ],
  },
  {
    slug: 'how-to-create-professional-business-invoices',
    title: 'How to Create Professional Business Invoices',
    seoTitle: 'How to Create Professional Business Invoices That Get Paid Faster | InvoiceGenTool',
    metaDescription:
      'Discover practical formatting, branding, and clarity habits that make your business invoices look authoritative and speed up client payment approvals.',
    keywords:
      'how to create professional business invoices, business invoice best practices, clean invoice layout',
    category: 'Small Business',
    readTime: '5 min read',
    publishedDate: '2026-12-03',
    summary:
      'Formatting, clear item descriptions, and consistent brand identity reduce back-and-forth questions from client finance teams.',
    sections: [
      {
        heading: 'Use Consistent Visual Hierarchy and Brand Identity',
        paragraphs: [
          'An invoice is often the final touchpoint of a project. Uploading a sharp logo, keeping typography aligned, and selecting a layout suited to your client—such as Modern with your brand accent color or Professional with a structured dark header—signals reliability.',
        ],
      },
      {
        heading: 'Write Specific, Verifiable Line Item Descriptions',
        paragraphs: [
          'Generic descriptions like "Consulting Services — $2,500" frequently trigger approval delays because managers cannot recall what was delivered. Break charges into concise, recognizable phases or dates.',
        ],
        exampleBox: {
          title: 'Vague vs. Clear Line Items',
          lines: [
            'Weak: "Development work — $1,800"',
            'Strong: "E-commerce Checkout API Integration & Testing (Nov 18–Nov 29) — 24 hrs @ $75/hr = $1,800"',
          ],
        },
      },
      {
        heading: 'Standardize Your Defaults Before Sending',
        paragraphs: [
          'In InvoiceGenTool Settings, you can save your business address, logo, Tax ID, preferred currency, numbering pattern, and standard Net-14 or Net-30 payment terms once. Every new invoice inherits those defaults automatically, preventing accidental omissions.',
        ],
      },
    ],
    ctaLabel: 'Try Professional Invoice Templates',
    ctaTo: '/professional-invoice-generator',
    relatedLinks: [
      { label: 'Invoice Generator for Small Business', to: '/invoice-generator-for-small-business' },
      { label: 'Workspace Settings', to: '/settings' },
      { label: 'How to Create an Invoice Online for Free', to: '/resources/how-to-create-an-invoice-online-for-free' },
    ],
  },
  {
    slug: 'invoice-vs-receipt-key-differences',
    title: 'Invoice vs Receipt: Key Differences Explained',
    seoTitle: 'Invoice vs Receipt: Key Differences & When to Send Each | InvoiceGenTool',
    metaDescription:
      'Understand the exact difference between an invoice, a quotation, and a payment receipt, plus when freelancers and businesses should issue each document.',
    keywords:
      'invoice vs receipt, difference between invoice and receipt, when to send invoice vs receipt',
    category: 'Small Business',
    readTime: '4 min read',
    publishedDate: '2026-12-03',
    summary:
      'Quotations propose pricing, invoices request payment, and receipts confirm funds arrived. Here is how they fit together cleanly.',
    sections: [
      {
        heading: 'The Core Difference: Request vs. Confirmation',
        paragraphs: [
          'An invoice is issued before payment is made to formally request money for delivered goods or services. It includes a due date and payment instructions.',
          'A receipt is issued after payment has been collected to confirm that the buyer has fulfilled their payment obligation. It records the payment date, payment method, transaction reference, and amount paid.',
        ],
      },
      {
        heading: 'How Quotations, Invoices, and Receipts Work in Sequence',
        paragraphs: [
          'Most service projects follow a three-document lifecycle:',
        ],
        bullets: [
          'Quotation (Estimate): Sent before work starts to agree on scope, price, and validity date.',
          'Invoice: Issued upon milestone completion or delivery to request payment by a specific due date.',
          'Receipt: Issued once funds settle—showing whether the payment covered the full balance or a partial deposit.',
        ],
        exampleBox: {
          title: 'Real-World Project Flow in InvoiceGenTool',
          lines: [
            '1. Create Quote QT-2026-001 in Quotation Generator ($2,000 Valid for 30 days).',
            '2. Client approves -> Click "Convert to Invoice" to create INV-2026-0001.',
            '3. Client pays $2,000 via Bank Transfer -> Issue Receipt REC-2026-001 showing Balance Remaining: $0.00.',
          ],
        },
      },
    ],
    ctaLabel: 'Open Receipt Generator',
    ctaTo: '/receipt-generator',
    relatedLinks: [
      { label: 'Free Receipt Generator', to: '/free-receipt-generator' },
      { label: 'Quotation Generator', to: '/quotation-generator' },
      { label: 'Free Quotation Maker', to: '/free-quotation-maker' },
    ],
  },
  {
    slug: 'how-to-create-an-invoice-for-freelancers',
    title: 'How to Create an Invoice for Freelancers',
    seoTitle: 'How to Create an Invoice for Freelancers (Hourly & Fixed) | InvoiceGenTool',
    metaDescription:
      'A practical guide for freelancers and independent contractors on structuring hourly or milestone invoices, billing international clients, and setting clear terms.',
    keywords:
      'how to create an invoice for freelancers, freelance invoicing guide, contractor billing tips',
    category: 'Freelancers',
    readTime: '5 min read',
    publishedDate: '2026-12-03',
    summary:
      'Practical tips for solo designers, developers, writers, and consultants billing domestic or international clients.',
    sections: [
      {
        heading: 'Hourly Billing vs. Milestone Billing',
        paragraphs: [
          'If you bill hourly, enter total logged hours in the Qty field and your hourly rate in Unit Price (decimal values like 12.5 hours work automatically). If you bill fixed project milestones, set Qty to 1 and describe the exact milestone delivered.',
        ],
      },
      {
        heading: 'Handling International Currencies Clearly',
        paragraphs: [
          'Always invoice in the currency agreed upon in your contract. In InvoiceGenTool, you can switch currency per invoice—for instance, billing a UK client in GBP and a US client in USD—while keeping your default currency saved in Settings.',
        ],
      },
      {
        heading: 'Preventing Late Payments With Clear Terms',
        paragraphs: [
          'State your accepted payment channels clearly (bank routing, IBAN, Wise, or PayPal) and include a firm calendar due date. Save every sent invoice in Invoice History so overdue balances stand out immediately.',
        ],
        bullets: [
          'Send invoices promptly on the day a milestone is approved.',
          'Reference any client Purchase Order (PO) number in the Notes section if requested.',
          'Duplicate recurring monthly retainer invoices from History in one click.',
        ],
      },
    ],
    ctaLabel: 'Open Freelance Invoice Generator',
    ctaTo: '/invoice-generator-for-freelancers',
    relatedLinks: [
      { label: 'Simple Invoice Generator for Freelancers', to: '/invoice-generator-for-freelancers' },
      { label: 'Quotation Generator', to: '/quotation-generator' },
      { label: 'How to Calculate Invoice Totals', to: '/resources/how-to-calculate-invoice-totals' },
    ],
  },
  {
    slug: 'how-to-calculate-invoice-totals',
    title: 'How to Calculate Invoice Totals (Subtotals, Discounts & Tax)',
    seoTitle: 'How to Calculate Invoice Totals, Discounts & Tax Accurately | InvoiceGenTool',
    metaDescription:
      'Learn the standard accounting order for calculating invoice subtotals, percentage or fixed discounts, and GST/sales tax so your billing math is always exact.',
    keywords:
      'how to calculate invoice totals, invoice discount before tax, gst invoice math, calculate subtotal and tax',
    category: 'Billing Math',
    readTime: '4 min read',
    publishedDate: '2026-12-03',
    summary:
      'Avoid rounding errors and client disputes by following the standard order of operations: line totals, subtotal, discount, net taxable value, and tax.',
    sections: [
      {
        heading: 'The Standard Order of Operations',
        paragraphs: [
          'In standard commercial invoicing, discounts reduce the taxable value before tax is computed:',
        ],
        bullets: [
          'Step 1 (Line Total): Quantity × Unit Price for each row, rounded to two decimal places.',
          'Step 2 (Subtotal): Sum of all line totals.',
          'Step 3 (Discount): Apply either a percentage of the subtotal or a fixed deduction (capped at the subtotal).',
          'Step 4 (Taxable Base): Subtotal − Discount Amount.',
          'Step 5 (Tax & Grand Total): Taxable Base × (Tax Rate / 100), then add Tax Amount to Taxable Base.',
        ],
        exampleBox: {
          title: 'Worked Example (10% Discount + 18% GST)',
          lines: [
            'Line 1: Website Audit (1 × $1,000.00) = $1,000.00',
            'Subtotal = $1,000.00',
            'Discount (10%) = -$100.00  ->  Net Taxable Amount = $900.00',
            'Tax (18% of $900.00) = $162.00',
            'Grand Total = $900.00 + $162.00 = $1,062.00',
          ],
        },
      },
      {
        heading: 'Extracting Tax From Tax-Inclusive Prices',
        paragraphs: [
          'If you quoted a client a tax-inclusive flat price (for example, $1,180 including 18% GST), divide by 1.18 to recover the net base ($1,000) before itemizing your invoice. You can check inclusive or exclusive figures quickly in our GST Calculator and Discount Calculator.',
        ],
      },
    ],
    ctaLabel: 'Try the GST Calculator',
    ctaTo: '/gst-calculator',
    relatedLinks: [
      { label: 'Free GST Calculator', to: '/gst-calculator' },
      { label: 'Free Discount Calculator', to: '/discount-calculator' },
      { label: 'GST Invoice Generator', to: '/gst-invoice-generator' },
    ],
  },
  {
    slug: 'common-invoice-mistakes-to-avoid',
    title: 'Common Invoice Mistakes to Avoid',
    seoTitle: 'Common Invoice Mistakes to Avoid (And How to Fix Them) | InvoiceGenTool',
    metaDescription:
      'Discover the most frequent invoicing errors—missing PO numbers, vague descriptions, duplicate IDs, and unclear payment instructions—that delay client payments.',
    keywords:
      'common invoice mistakes, why invoices get delayed, invoicing errors to avoid',
    category: 'Getting Started',
    readTime: '4 min read',
    publishedDate: '2026-12-03',
    summary:
      'Small administrative oversights cause the majority of late payments. Double-check these seven items before hitting send.',
    sections: [
      {
        heading: 'Top Mistakes That Slow Down Client Payouts',
        paragraphs: [
          'Even when a client intends to pay on time, missing or ambiguous information can stall an invoice inside an approval queue:',
        ],
        bullets: [
          'Reusing an old invoice number after duplicating a template—which triggers duplicate-invoice rejection in accounting software.',
          'Leaving out payment instructions (account/IBAN/routing or payment email), forcing the client to reply and ask how to pay.',
          'Forgetting to update the currency symbol when billing an international client.',
          'Sending editable Word or Excel files instead of a locked PDF.',
          'Omitting due dates or tax registration IDs required by B2B procurement teams.',
        ],
      },
      {
        heading: 'How InvoiceGenTool Helps Prevent These Errors',
        paragraphs: [
          'InvoiceGenTool validates required business, client, email, and line-item fields before saving, assigns unique sequential invoice numbers automatically when creating or duplicating drafts, and exports clean, non-editable A4 PDF files.',
        ],
      },
    ],
    ctaLabel: 'Create an Error-Free Invoice',
    ctaTo: '/#generator',
    relatedLinks: [
      { label: 'What Information Should an Invoice Include?', to: '/resources/what-information-should-an-invoice-include' },
      { label: 'What Is an Invoice Number?', to: '/resources/what-is-an-invoice-number' },
      { label: 'PDF Invoice Generator', to: '/pdf-invoice-generator' },
    ],
  },
  {
    slug: 'how-to-generate-and-download-an-invoice-pdf',
    title: 'How to Generate and Download an Invoice PDF',
    seoTitle: 'How to Generate and Download an Invoice PDF Online | InvoiceGenTool',
    metaDescription:
      'Learn why PDF is the universal format for client invoices and how to generate crisp, properly paginated A4 PDF invoices in InvoiceGenTool.',
    keywords:
      'how to generate invoice pdf, download invoice pdf, why send invoices as pdf',
    category: 'Getting Started',
    readTime: '3 min read',
    publishedDate: '2026-12-03',
    summary:
      'Why PDF remains the safest format for client billing and how to export crisp A4 PDFs directly from your browser.',
    sections: [
      {
        heading: 'Why Clients Prefer PDF Invoices Over Spreadsheets',
        paragraphs: [
          'Unlike Word or Excel files, a PDF preserves exact margins, fonts, logo placement, and column alignment across Windows, macOS, iOS, and Android. It also prevents accidental edits after an invoice is issued.',
        ],
      },
      {
        heading: 'Two Ways to Export Clean A4 PDFs in InvoiceGenTool',
        paragraphs: [
          'InvoiceGenTool gives you two reliable export paths from the top toolbar:',
        ],
        bullets: [
          'Download PDF: Generates a direct A4 vector PDF file in your browser and downloads it immediately with your invoice number as the filename.',
          'Print: Opens your browser’s print sheet using dedicated @media print styles that strip navigation bars, editor inputs, and Dark Mode backgrounds—ideal if you prefer "Save as PDF" or physical printing.',
        ],
      },
      {
        heading: 'Tips for Sharp Logo Output in PDFs',
        paragraphs: [
          'Upload a clean PNG, JPG, WebP, or SVG logo with a transparent or white background. InvoiceGenTool automatically scales logos cleanly to fit the document header without distortion.',
        ],
      },
    ],
    ctaLabel: 'Open PDF Invoice Generator',
    ctaTo: '/pdf-invoice-generator',
    relatedLinks: [
      { label: 'PDF Invoice Generator', to: '/pdf-invoice-generator' },
      { label: 'How to Create an Invoice Online for Free', to: '/resources/how-to-create-an-invoice-online-for-free' },
      { label: 'FAQ', to: '/faq' },
    ],
  },
  {
    slug: 'what-is-an-invoice-number',
    title: 'What Is an Invoice Number and Why Is It Important?',
    seoTitle: 'What Is an Invoice Number and How Should You Format It? | InvoiceGenTool',
    metaDescription:
      'Understand why sequential invoice numbers matter for bookkeeping, taxes, and payment tracking—plus simple numbering formats you can configure automatically.',
    keywords:
      'what is an invoice number, invoice numbering format, sequential invoice numbers, how to number invoices',
    category: 'Small Business',
    readTime: '4 min read',
    publishedDate: '2026-12-03',
    summary:
      'A clean numbering format helps you track unpaid bills, answer client inquiries in seconds, and keep tax records audit-ready.',
    sections: [
      {
        heading: 'Why Every Invoice Needs a Unique Sequential ID',
        paragraphs: [
          'An invoice number is a unique identifier assigned to each billing document. Without unique sequential IDs, reconciling bank deposits against specific projects—or answering tax audit questions—becomes error-prone.',
        ],
        bullets: [
          'Prevents duplicate payments or missed bills in client accounting systems.',
          'Speeds up support conversations ("Please check INV-2026-0042").',
          'Makes chronological tracking straightforward during year-end bookkeeping.',
        ],
      },
      {
        heading: 'Recommended Invoice Numbering Formats',
        paragraphs: [
          'Choose a format that scales cleanly as your client list grows:',
        ],
        exampleBox: {
          title: 'Popular Token Patterns Supported in InvoiceGenTool Settings',
          lines: [
            'INV-{YYYY}-{NNNN}  ->  INV-2026-0001, INV-2026-0002',
            'INV-{YYYY}{MM}-{NNN}  ->  INV-202612-001, INV-202612-002',
            'PRO-{NNNN}  ->  PRO-0001, PRO-0002',
          ],
        },
      },
    ],
    ctaLabel: 'Configure Your Numbering Format',
    ctaTo: '/settings',
    relatedLinks: [
      { label: 'How Small Businesses Can Manage Invoices', to: '/resources/how-small-businesses-can-manage-invoices' },
      { label: 'What Information Should an Invoice Include?', to: '/resources/what-information-should-an-invoice-include' },
      { label: 'Invoice Generator for Small Business', to: '/invoice-generator-for-small-business' },
    ],
  },
  {
    slug: 'how-small-businesses-can-manage-invoices',
    title: 'How Small Businesses Can Manage Invoices Efficiently',
    seoTitle: 'How Small Businesses Can Manage Invoices Without Bloat | InvoiceGenTool',
    metaDescription:
      'Build a simple, repeatable invoicing workflow for your small business—covering quotes, invoice status tracking, overdue checks, and PDF archiving.',
    keywords:
      'how small businesses manage invoices, small business invoicing workflow, track paid and unpaid invoices',
    category: 'Small Business',
    readTime: '5 min read',
    publishedDate: '2026-12-03',
    summary:
      'You do not need complex enterprise software to stay on top of billing. A consistent four-step routine keeps cash flow predictable.',
    sections: [
      {
        heading: '1. Standardize Estimates Before Work Begins',
        paragraphs: [
          'Start every new engagement with a written quotation that specifies scope, pricing, taxes, and a Valid Until date. Once accepted, convert that quote directly into an invoice so no billable line items are missed.',
        ],
      },
      {
        heading: '2. Track Paid, Unpaid, and Overdue Balances Weekly',
        paragraphs: [
          'Review your Billing Dashboard and Invoice History once a week. InvoiceGenTool automatically flags unpaid invoices whose due date has passed as Overdue, helping you follow up promptly before balances age.',
        ],
      },
      {
        heading: '3. Issue Payment Receipts & Archive Final PDFs',
        paragraphs: [
          'When payment clears, mark the invoice as Paid in Invoice History and issue a matching receipt from the Receipt Generator if the client requests payment proof. Always store exported PDF copies in a dated cloud or local accounting folder organized by year and month.',
        ],
      },
    ],
    ctaLabel: 'Open Small Business Invoice Generator',
    ctaTo: '/invoice-generator-for-small-business',
    relatedLinks: [
      { label: 'Invoice Generator for Small Business', to: '/invoice-generator-for-small-business' },
      { label: 'Invoice vs Receipt: Key Differences', to: '/resources/invoice-vs-receipt-key-differences' },
      { label: 'Quotation Generator', to: '/quotation-generator' },
    ],
  },
];

export function getArticleBySlug(slug: string): GuideArticle | undefined {
  return GUIDE_ARTICLES.find((a) => a.slug === slug);
}
