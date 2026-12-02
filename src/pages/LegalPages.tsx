import React, { useState } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { useAppStore } from '../context/AppContext';
import { useSeo } from '../hooks/useSeo';
import { Link } from '../router/Router';
import { isValidEmail } from '../utils/formatters';

export const AboutPage: React.FC = () => {
  useSeo({
    title: 'About Us – InvoiceCraft',
    description:
      'Learn about InvoiceCraft, our mission to provide fast, privacy-first, free online invoicing and financial tools with zero registration.',
    path: '/about',
  });

  return (
    <article className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
      <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
        About InvoiceCraft
      </h1>
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        InvoiceCraft was built for freelancers, independent contractors, consultants, and small
        businesses who need a clean, dependable way to generate invoices, quotations, and payment
        receipts without paying for bloated subscription software or handing client records to a
        third-party database.
      </p>

      <section className="space-y-2 border-t border-slate-200 pt-6 dark:border-slate-800">
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          Privacy-First Architecture
        </h2>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Every document you create in InvoiceCraft is processed directly inside your web browser.
          Saved invoices, business profiles, logos, and settings are stored locally via your
          browser&apos;s LocalStorage API. No accounts, logins, or cloud sync servers stand between
          you and your paperwork.
        </p>
      </section>

      <section className="space-y-2 border-t border-slate-200 pt-6 dark:border-slate-800">
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          What We Offer
        </h2>
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <li>Free Online Invoice Generator with Modern, Minimal, and Professional A4 templates</li>
          <li>Quotation Generator with one-click conversion into invoices</li>
          <li>Receipt Generator for official payment confirmations</li>
          <li>GST & Sales Tax Calculator and Discount & Savings Calculator</li>
          <li>Local Invoice History & Billing Dashboard</li>
        </ul>
      </section>

      <div className="border-t border-slate-200 pt-6 dark:border-slate-800">
        <Link
          to="/"
          className="inline-flex items-center rounded-lg bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-700"
        >
          Start Creating Invoices
        </Link>
      </div>
    </article>
  );
};

export const ContactPage: React.FC = () => {
  const { notify } = useAppStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useSeo({
    title: 'Contact Us – InvoiceCraft',
    description:
      'Get in touch with the InvoiceCraft team for support, bug reports, feature suggestions, or partnership inquiries.',
    path: '/contact',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!email.trim() || !isValidEmail(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
    notify('Your message draft has been prepared.');
  };

  const inputClass =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100';

  return (
    <div className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Contact Us
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Have a question, bug report, or template request? Reach out using the form below or email
          us directly.
        </p>
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm dark:border-slate-800 dark:bg-slate-800/50">
        <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" />
        <span className="text-slate-600 dark:text-slate-300">Direct Email:</span>
        <a
          href="mailto:support@invoicecraft.app"
          className="font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          support@invoicecraft.app
        </a>
      </div>

      {submitted ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-900/60 dark:bg-emerald-950/30">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                Inquiry Ready to Send
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Thank you, {name}. Because InvoiceCraft is a static client-side application without a
                backend server, please click below to open your email client with your message
                pre-filled.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={`mailto:support@invoicecraft.app?subject=${encodeURIComponent(
                    subject || 'InvoiceCraft Inquiry'
                  )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Open in Email App</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setSubject('');
                    setMessage('');
                  }}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  Write Another Message
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Your Name *
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className={inputClass}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.name}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Email Address *
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.email}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Feature feedback or support question"
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Message *
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="How can we help?"
              className={inputClass}
            />
            {errors.message && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <Send className="h-4 w-4" />
            <span>Continue</span>
          </button>
        </form>
      )}
    </div>
  );
};

export const PrivacyPolicyPage: React.FC = () => {
  useSeo({
    title: 'Privacy Policy – InvoiceCraft',
    description:
      'Read the InvoiceCraft Privacy Policy covering local browser storage, zero server data collection, cookies, and third-party advertising disclosures.',
    path: '/privacy-policy',
  });

  return (
    <article className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
      <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
        Privacy Policy
      </h1>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Last updated: December 2026
      </p>

      <section className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          1. Local-Only Invoice & Business Data
        </h2>
        <p>
          InvoiceCraft operates as a client-side static web application. All business information,
          logos, client contact details, invoices, quotations, receipts, and workspace preferences
          you enter are saved exclusively in your browser&apos;s LocalStorage. We do not transmit,
          collect, store, or sell your invoice records on external servers.
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          2. Cookies & Third-Party Advertising (Google AdSense)
        </h2>
        <p>
          We may display advertisements served by Google AdSense or similar advertising partners to
          keep InvoiceCraft free. Third-party vendors, including Google, may use cookies to serve
          ads based on a user&apos;s prior visits to this website or other websites. Users may opt
          out of personalized advertising by visiting{' '}
          <a
            href="https://www.google.com/settings/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline dark:text-blue-400"
          >
            Google Ads Settings
          </a>
          .
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          3. Server Logs & Analytics
        </h2>
        <p>
          Standard static hosting providers (such as Vercel) may record anonymous technical access
          logs (such as IP address, browser type, and requested URL) strictly for infrastructure
          security and reliability.
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          4. Your Control Over Data
        </h2>
        <p>
          You can delete individual invoices, quotations, receipts, or reset settings at any time
          within the application, or clear all site data through your browser settings.
        </p>
      </section>
    </article>
  );
};

export const TermsPage: React.FC = () => {
  useSeo({
    title: 'Terms and Conditions – InvoiceCraft',
    description:
      'Review the Terms and Conditions governing use of InvoiceCraft free invoicing, quotation, receipt, and tax calculation tools.',
    path: '/terms',
  });

  return (
    <article className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
      <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
        Terms and Conditions
      </h1>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Last updated: December 2026
      </p>

      <section className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing or using InvoiceCraft, you agree to be bound by these Terms and Conditions.
          If you do not agree, please discontinue use of the website.
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          2. Permitted Use
        </h2>
        <p>
          InvoiceCraft provides free browser-based document generation and calculation utilities for
          personal and commercial billing. You are solely responsible for verifying the accuracy of
          all figures, tax rates, legal notices, and compliance requirements on documents you issue.
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          3. Data Persistence & Backups
        </h2>
        <p>
          Because data is stored in your browser&apos;s LocalStorage, clearing browser cache/site
          data or switching devices will not carry over unsaved or locally stored records. We
          recommend downloading PDF copies of finalized invoices for permanent accounting archives.
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          4. Limitation of Liability
        </h2>
        <p>
          InvoiceCraft is provided on an &quot;as-is&quot; and &quot;as-available&quot; basis
          without warranties of any kind. In no event shall InvoiceCraft or its contributors be
          liable for any indirect, incidental, or consequential damages arising from use of the
          tools.
        </p>
      </section>
    </article>
  );
};

export const DisclaimerPage: React.FC = () => {
  useSeo({
    title: 'Disclaimer – InvoiceCraft',
    description:
      'Important legal, tax, and financial disclaimer regarding documents and calculations created with InvoiceCraft.',
    path: '/disclaimer',
  });

  return (
    <article className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
      <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
        Disclaimer
      </h1>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Last updated: December 2026
      </p>

      <section className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          Not Tax, Legal, or Accounting Advice
        </h2>
        <p>
          The invoice templates, quotation forms, receipts, GST calculators, and discount
          calculators provided by InvoiceCraft are intended strictly as general productivity tools.
          They do not constitute professional tax, legal, or accounting advice.
        </p>
      </section>

      <section className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          Regional Compliance Responsibility
        </h2>
        <p>
          Tax regulations—including GST, VAT, sales tax, mandatory invoice fields, and statutory
          record-keeping rules—vary by jurisdiction. Please consult a qualified accountant or local
          tax authority to confirm that your issued invoices satisfy applicable statutory
          requirements.
        </p>
      </section>
    </article>
  );
};
