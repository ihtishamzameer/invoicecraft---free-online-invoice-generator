import React from 'react';
import { AppProvider } from './context/AppContext';
import { AppLayout } from './layouts/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { DiscountCalculatorPage } from './pages/DiscountCalculatorPage';
import { GstCalculatorPage } from './pages/GstCalculatorPage';
import { HistoryPage } from './pages/HistoryPage';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  ContactPage,
  DisclaimerPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/LegalPages';
import { QuotationGeneratorPage } from './pages/QuotationGeneratorPage';
import { ReceiptGeneratorPage } from './pages/ReceiptGeneratorPage';
import { SEO_LANDING_CONFIGS, SeoLandingPage } from './pages/SeoLandingPage';
import { SettingsPage } from './pages/SettingsPage';
import { Link, RouterProvider, useRouter } from './router/Router';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Invoice Generator',
  '/dashboard': 'Dashboard',
  '/invoices': 'Invoice History',
  '/settings': 'Settings',
  '/quotation-generator': 'Quotation Generator',
  '/receipt-generator': 'Receipt Generator',
  '/gst-calculator': 'GST Calculator',
  '/discount-calculator': 'Discount Calculator',
  '/free-invoice-generator': 'Free Invoice Generator',
  '/invoice-generator-pdf': 'Invoice Generator PDF',
  '/freelance-invoice-generator': 'Freelance Invoice Generator',
  '/gst-invoice-generator': 'GST Invoice Generator',
  '/free-quotation-maker': 'Free Quotation Maker',
  '/free-receipt-generator': 'Free Receipt Generator',
  '/about': 'About Us',
  '/contact': 'Contact Us',
  '/privacy-policy': 'Privacy Policy',
  '/terms': 'Terms & Conditions',
  '/disclaimer': 'Disclaimer',
};

const AppRoutes: React.FC = () => {
  const { path } = useRouter();
  const pageTitle = ROUTE_TITLES[path] || 'InvoiceCraft';

  const renderPage = () => {
    if (path === '/') return <HomePage />;
    if (path === '/dashboard') return <DashboardPage />;
    if (path === '/invoices') return <HistoryPage />;
    if (path === '/settings') return <SettingsPage />;
    if (path === '/quotation-generator') return <QuotationGeneratorPage />;
    if (path === '/receipt-generator') return <ReceiptGeneratorPage />;
    if (path === '/gst-calculator') return <GstCalculatorPage />;
    if (path === '/discount-calculator') return <DiscountCalculatorPage />;
    if (path in SEO_LANDING_CONFIGS) return <SeoLandingPage routePath={path} />;
    if (path === '/about') return <AboutPage />;
    if (path === '/contact') return <ContactPage />;
    if (path === '/privacy-policy') return <PrivacyPolicyPage />;
    if (path === '/terms') return <TermsPage />;
    if (path === '/disclaimer') return <DisclaimerPage />;

    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Page Not Found
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          The page you requested could not be found. Return to the Invoice Generator to continue.
        </p>
        <Link
          to="/"
          className="mt-5 inline-flex rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Go to Invoice Generator
        </Link>
      </div>
    );
  };

  return <AppLayout pageTitle={pageTitle}>{renderPage()}</AppLayout>;
};

export default function App() {
  return (
    <AppProvider>
      <RouterProvider>
        <AppRoutes />
      </RouterProvider>
    </AppProvider>
  );
}
