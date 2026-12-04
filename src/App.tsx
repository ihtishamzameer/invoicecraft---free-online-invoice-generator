import React from 'react';
import { AppProvider } from './context/AppContext';
import { getArticleBySlug } from './data/articles';
import { useSeo } from './hooks/useSeo';
import { AppLayout } from './layouts/AppLayout';
import { ArticlePage } from './pages/ArticlePage';
import { DashboardPage } from './pages/DashboardPage';
import { DiscountCalculatorPage } from './pages/DiscountCalculatorPage';
import { FaqPage } from './pages/FaqPage';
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
import { ResourcesPage } from './pages/ResourcesPage';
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
  '/online-invoice-maker': 'Online Invoice Maker',
  '/pdf-invoice-generator': 'PDF Invoice Generator',
  '/invoice-generator-for-freelancers': 'Invoice Generator for Freelancers',
  '/invoice-generator-for-small-business': 'Invoice Generator for Small Business',
  '/professional-invoice-generator': 'Professional Invoice Generator',
  '/gst-invoice-generator': 'GST Invoice Generator',
  '/free-quotation-maker': 'Free Quotation Maker',
  '/free-receipt-generator': 'Free Receipt Generator',
  '/resources': 'Resources & Guides',
  '/faq': 'FAQ',
  '/about': 'About Us',
  '/contact': 'Contact Us',
  '/privacy-policy': 'Privacy Policy',
  '/terms': 'Terms & Conditions',
  '/disclaimer': 'Disclaimer',
};

const NotFoundView: React.FC<{ path: string }> = ({ path }) => {
  useSeo({
    title: 'Page Not Found – InvoiceGenTool',
    description: 'The requested page could not be found on InvoiceGenTool.',
    path,
    noindex: true,
  });

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
      <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
        Page Not Found
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        The page you requested could not be found. Return to the Free Online Invoice Generator or
        explore our invoicing guides.
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Go to Invoice Generator
        </Link>
        <Link
          to="/resources"
          className="inline-flex rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          Browse Resources
        </Link>
      </div>
    </div>
  );
};

const AppRoutes: React.FC = () => {
  const { path } = useRouter();

  let pageTitle = ROUTE_TITLES[path] || 'InvoiceGenTool';
  let breadcrumbs: { label: string; to?: string }[] | undefined;

  if (path.startsWith('/resources/')) {
    const slug = path.replace('/resources/', '');
    const article = getArticleBySlug(slug);
    pageTitle = article ? article.title : 'Guide Not Found';
    breadcrumbs = [
      { label: 'Resources', to: '/resources' },
      { label: pageTitle },
    ];
  }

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
    if (path === '/resources') return <ResourcesPage />;
    if (path.startsWith('/resources/')) {
      return <ArticlePage slug={path.replace('/resources/', '')} />;
    }
    if (path === '/faq') return <FaqPage />;
    if (path === '/about') return <AboutPage />;
    if (path === '/contact') return <ContactPage />;
    if (path === '/privacy-policy') return <PrivacyPolicyPage />;
    if (path === '/terms') return <TermsPage />;
    if (path === '/disclaimer') return <DisclaimerPage />;

    return <NotFoundView path={path} />;
  };

  return (
    <AppLayout pageTitle={pageTitle} breadcrumbs={breadcrumbs}>
      {renderPage()}
    </AppLayout>
  );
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
