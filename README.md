# InvoiceCraft – Free Online Invoice Generator

InvoiceCraft is a lightweight, privacy-first, static SaaS web application for creating professional invoices, quotations, and payment receipts directly in the browser. All user data is stored locally via `localStorage`, and PDF export uses print-optimized A4 CSS—requiring zero backend servers, databases, or user registration.

## Features

- **Dashboard**: Track total invoices, paid/unpaid/overdue counts, total invoiced amounts by currency, and recent activity.
- **Invoice Generator**: Live A4 preview with Modern, Minimal, and Professional templates, custom business logo upload, multi-currency support (`USD`, `PKR`, `GBP`, `EUR`, `CAD`, `AUD`, `INR`, `AED`, `SAR`, `JPY`), line items, percentage/fixed discounts, tax calculation, notes, payment instructions, and terms.
- **Print & PDF Export**: Browser-native PDF generation formatted cleanly for A4 paper, automatically hiding navigation, sidebars, forms, and ad containers.
- **Invoice History**: Search, filter (`All`, `Paid`, `Unpaid`, `Overdue`), edit, duplicate, toggle status, download PDF, and delete with confirmation.
- **Free Financial Tools**: Quotation Generator (with one-click Convert to Invoice), Receipt Generator, GST/VAT Calculator, and Discount Calculator.
- **Settings & Preferences**: Persistent default business details, logo, currency, tax rate, custom invoice numbering format, default template, and Light/Dark/System theme.
- **SEO & AdSense Ready**: Unique per-route metadata, canonical URLs, JSON-LD structured data, `robots.txt`, `sitemap.xml`, legal compliance pages, and unobtrusive responsive ad slots.

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Lucide React Icons
- Browser LocalStorage + Print CSS

## Getting Started

```bash
# Install dependencies
npm install

# Start development server on port 3000
npm run dev

# Typecheck
npm run lint

# Build for production
npm run build
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Keep the default Vite preset (`Build Command: npm run build`, `Output Directory: dist`).
4. `vercel.json` is included for clean client-side SPA routing rewrites.
5. Update the domain URLs in `public/sitemap.xml` to match your custom production domain after deployment.

## Integrating Google AdSense

Designated responsive ad containers are provided in `src/components/common/AdSlot.tsx`. Once your domain is approved for Google AdSense:

1. Add your AdSense `<script async src="https://pagead2.googlesyndication.com/..."></script>` tag to `index.html`.
2. Replace the reserved slot markup inside `src/components/common/AdSlot.tsx` with your `<ins class="adsbygoogle">` unit and `data-ad-client` / `data-ad-slot` attributes.
