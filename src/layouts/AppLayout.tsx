import React, { useState } from 'react';
import {
  BookOpen,
  Calculator,
  ChevronRight,
  FilePlus2,
  FileSpreadsheet,
  HelpCircle,
  History,
  LayoutDashboard,
  Menu,
  Monitor,
  Moon,
  Percent,
  Receipt,
  Settings,
  Sun,
  X,
} from 'lucide-react';
import { useAppStore } from '../context/AppContext';
import { Link, useRouter } from '../router/Router';
import { ThemePreference } from '../types/invoice';
import { BrandLogo } from '../components/common/BrandLogo';
import { ToastRegion } from '../components/common/ToastRegion';

interface AppLayoutProps {
  pageTitle: string;
  breadcrumbs?: { label: string; to?: string }[];
  children: React.ReactNode;
}

const MAIN_NAV = [
  { label: 'Invoice Generator', to: '/', icon: FilePlus2 },
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Invoice History', to: '/invoices', icon: History },
  { label: 'Settings', to: '/settings', icon: Settings },
];

const TOOLS_NAV = [
  { label: 'Quotation Generator', to: '/quotation-generator', icon: FileSpreadsheet },
  { label: 'Receipt Generator', to: '/receipt-generator', icon: Receipt },
  { label: 'GST Calculator', to: '/gst-calculator', icon: Calculator },
  { label: 'Discount Calculator', to: '/discount-calculator', icon: Percent },
];

const LEARN_NAV = [
  { label: 'Guides & Resources', to: '/resources', icon: BookOpen },
  { label: 'FAQ', to: '/faq', icon: HelpCircle },
];

const THEME_OPTIONS: {
  value: ThemePreference;
  label: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'Auto', icon: Monitor },
];

export const AppLayout: React.FC<AppLayoutProps> = ({
  pageTitle,
  breadcrumbs,
  children,
}) => {
  const { path, navigate } = useRouter();
  const { settings, setTheme, resolvedTheme, setEditingInvoiceId } = useAppStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNewInvoice = () => {
    setEditingInvoiceId(null);
    setSidebarOpen(false);
    navigate('/#generator', { scrollTop: false });
  };

  const toggleLightDark = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  const renderNavLink = (item: {
    label: string;
    to: string;
    icon: React.FC<{ className?: string }>;
  }) => {
    const Icon = item.icon;
    const isActive =
      item.to === '/resources'
        ? path === '/resources' || path.startsWith('/resources/')
        : path === item.to;
    return (
      <Link
        key={item.to}
        to={item.to}
        onClick={() => setSidebarOpen(false)}
        className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
          isActive
            ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
        }`}
      >
        <Icon className="h-4 w-4 shrink-0" />
        <span className="truncate">{item.label}</span>
      </Link>
    );
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between overflow-y-auto bg-white px-4 py-5 dark:bg-slate-900">
      <div>
        <div className="flex items-center justify-between px-2 pb-6">
          <Link
            to="/"
            onClick={() => setSidebarOpen(false)}
            aria-label="InvoiceGenTool Home"
            className="whitespace-nowrap shrink-0"
          >
            <BrandLogo size="md" />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation menu"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Primary workspace navigation" className="space-y-5">
          <div>
            <p className="mb-2 px-3 text-xs font-semibold text-slate-400 dark:text-slate-500">
              Workspace
            </p>
            <div className="space-y-1">{MAIN_NAV.map(renderNavLink)}</div>
          </div>

          <div>
            <p className="mb-2 px-3 text-xs font-semibold text-slate-400 dark:text-slate-500">
              Free Tools
            </p>
            <div className="space-y-1">{TOOLS_NAV.map(renderNavLink)}</div>
          </div>

          <div>
            <p className="mb-2 px-3 text-xs font-semibold text-slate-400 dark:text-slate-500">
              Learn &amp; Help
            </p>
            <div className="space-y-1">{LEARN_NAV.map(renderNavLink)}</div>
          </div>
        </nav>
      </div>

      <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
        <p className="mb-2 px-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
          Appearance
        </p>
        <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
          {THEME_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const active = settings.theme === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setTheme(opt.value)}
                aria-label={`Set theme to ${opt.label}`}
                className={`flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="no-print fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-slate-200 bg-white lg:block dark:border-slate-800 dark:bg-slate-900">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {sidebarOpen && (
        <div className="no-print fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/45"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-50 w-72 max-w-[85vw] border-r border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        {/* Top Bar */}
        <header className="no-print sticky top-0 z-20 flex h-14 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-xs sm:px-6 lg:px-8 dark:border-slate-800 dark:bg-slate-900/95">
          {/* Zone 1: Mobile toggle + Brand / Page context */}
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex min-w-0 items-center gap-2 text-sm">
              <Link
                to="/"
                aria-label="InvoiceGenTool Home"
                className="lg:hidden whitespace-nowrap shrink-0"
              >
                <BrandLogo size="sm" />
              </Link>
              <span className="text-slate-300 lg:hidden dark:text-slate-700">/</span>
              <span className="truncate font-medium text-slate-600 dark:text-slate-300">
                {pageTitle}
              </span>
            </div>
          </div>

          {/* Zone 2: Concise Quick Links */}
          <nav
            aria-label="Top navigation"
            className="hidden md:flex items-center gap-5 text-sm font-medium text-slate-600 dark:text-slate-400"
          >
            <Link
              to="/"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Generator
            </Link>
            <Link
              to="/quotation-generator"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Quotations
            </Link>
            <Link
              to="/receipt-generator"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Receipts
            </Link>
            <Link
              to="/resources"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Guides
            </Link>
            <Link
              to="/faq"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              FAQ
            </Link>
          </nav>

          {/* Zone 3: Theme Switch + Primary Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleLightDark}
              aria-label={
                resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
              }
              title={resolvedTheme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {resolvedTheme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-slate-600 shrink-0" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleNewInvoice}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
            >
              <FilePlus2 className="h-3.5 w-3.5 shrink-0" />
              <span>Create Invoice</span>
            </button>
          </div>
        </header>

        {/* Page Main */}
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[1280px]">
            {path !== '/' && (
              <nav
                aria-label="Breadcrumb"
                className="no-print mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"
              >
                <Link
                  to="/"
                  className="font-medium hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Home
                </Link>
                {breadcrumbs && breadcrumbs.length > 0 ? (
                  breadcrumbs.map((crumb, index) => (
                    <React.Fragment key={`${crumb.label}-${index}`}>
                      <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      {crumb.to ? (
                        <Link
                          to={crumb.to}
                          className="font-medium hover:text-blue-600 dark:hover:text-blue-400"
                        >
                          {crumb.label}
                        </Link>
                      ) : (
                        <span className="font-medium text-slate-700 dark:text-slate-200">
                          {crumb.label}
                        </span>
                      )}
                    </React.Fragment>
                  ))
                ) : (
                  <>
                    <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span className="font-medium text-slate-700 dark:text-slate-200">
                      {pageTitle}
                    </span>
                  </>
                )}
              </nav>
            )}
            {children}
          </div>
        </main>

        {/* Footer */}
        <footer className="no-print mt-12 border-t border-slate-200 bg-white px-4 py-10 sm:px-6 lg:px-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto max-w-[1280px]">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <Link to="/" aria-label="InvoiceGenTool Home">
                  <BrandLogo size="sm" />
                </Link>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Free online invoice generator for freelancers, agencies, and small businesses.
                  Customize templates, calculate taxes, and download print-ready A4 PDF documents
                  without signing up.
                </p>
              </div>

              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
                  Free Billing Tools
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li>
                    <Link to="/" className="hover:text-blue-600 dark:hover:text-blue-400">
                      Invoice Generator
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/quotation-generator"
                      className="hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      Quotation Generator
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/receipt-generator"
                      className="hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      Receipt Generator
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/gst-calculator"
                      className="hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      GST Calculator
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/discount-calculator"
                      className="hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      Discount Calculator
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
                  Solutions &amp; Guides
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li>
                    <Link
                      to="/free-invoice-generator"
                      className="hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      Free Invoice Generator
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/online-invoice-maker"
                      className="hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      Online Invoice Maker
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/pdf-invoice-generator"
                      className="hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      PDF Invoice Generator
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/invoice-generator-for-freelancers"
                      className="hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      For Freelancers
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/invoice-generator-for-small-business"
                      className="hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      For Small Business
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/professional-invoice-generator"
                      className="hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      Professional Templates
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/resources"
                      className="hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      Invoicing Resources
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
                  Company &amp; Support
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li>
                    <Link to="/faq" className="hover:text-blue-600 dark:hover:text-blue-400">
                      FAQ
                    </Link>
                  </li>
                  <li>
                    <Link to="/about" className="hover:text-blue-600 dark:hover:text-blue-400">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="hover:text-blue-600 dark:hover:text-blue-400">
                      Contact Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/privacy-policy"
                      className="hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link to="/terms" className="hover:text-blue-600 dark:hover:text-blue-400">
                      Terms and Conditions
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/disclaimer"
                      className="hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      Disclaimer
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800 dark:text-slate-400">
              <p>© {new Date().getFullYear()} InvoiceGenTool. All rights reserved.</p>
              <p>All invoice data is stored locally in your browser.</p>
            </div>
          </div>
        </footer>
      </div>

      <ToastRegion />
    </div>
  );
};
