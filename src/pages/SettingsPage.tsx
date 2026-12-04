import React, { useState } from 'react';
import { RotateCcw, Save } from 'lucide-react';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { LogoUploader } from '../components/common/LogoUploader';
import { DEFAULT_SETTINGS, useAppStore } from '../context/AppContext';
import { useSeo } from '../hooks/useSeo';
import { AppSettings, InvoiceTemplate, ThemePreference } from '../types/invoice';
import { clampNumber, formatInvoiceNumber } from '../utils/calculations';
import { CURRENCIES } from '../utils/currencies';
import { isValidEmail, isValidUrl } from '../utils/formatters';

export const SettingsPage: React.FC = () => {
  const { settings, updateSettings, notify } = useAppStore();
  const [form, setForm] = useState<AppSettings>(settings);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [resetModalOpen, setResetModalOpen] = useState(false);

  useSeo({
    title: 'Workspace Settings – InvoiceGenTool',
    description:
      'Configure default business information, logo, currency, tax rate, invoice numbering format, template, and theme preferences in InvoiceGenTool.',
    path: '/settings',
    noindex: true,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!isValidEmail(form.defaultBusiness.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!isValidUrl(form.defaultBusiness.website)) {
      nextErrors.website = 'Enter a valid website URL.';
    }
    if (!form.invoiceNumberFormat.trim()) {
      nextErrors.format = 'Invoice numbering format cannot be empty.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      notify('Please correct the highlighted settings fields.', 'error');
      return;
    }

    updateSettings(form);
    notify('Settings saved to browser storage.');
  };

  const handleResetDefaults = () => {
    setForm(DEFAULT_SETTINGS);
    updateSettings(DEFAULT_SETTINGS);
    setResetModalOpen(false);
    notify('Settings restored to defaults.', 'info');
  };

  const previewNumber = formatInvoiceNumber(form.invoiceNumberFormat, form.nextInvoiceSequence);

  const inputClass =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100';
  const labelClass = 'mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300';

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Workspace Settings
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Pre-fill new invoices, quotations, and receipts with your saved business defaults.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setResetModalOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Defaults</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Default Business Info */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-4 font-display text-base font-semibold text-slate-900 dark:text-white">
            Default Business Profile
          </h2>
          <div className="space-y-4">
            <LogoUploader
              logo={form.defaultBusiness.logo}
              onChange={(logo) =>
                setForm((prev) => ({
                  ...prev,
                  defaultBusiness: { ...prev.defaultBusiness, logo },
                }))
              }
              label="Default Business Logo"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="set-biz-name" className={labelClass}>
                  Business Name
                </label>
                <input
                  id="set-biz-name"
                  type="text"
                  value={form.defaultBusiness.name}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      defaultBusiness: { ...prev.defaultBusiness, name: e.target.value },
                    }))
                  }
                  placeholder="Acme Studio LLC"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="set-biz-email" className={labelClass}>
                  Email
                </label>
                <input
                  id="set-biz-email"
                  type="email"
                  value={form.defaultBusiness.email}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      defaultBusiness: { ...prev.defaultBusiness, email: e.target.value },
                    }))
                  }
                  placeholder="billing@acmestudio.com"
                  className={inputClass}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="set-biz-phone" className={labelClass}>
                  Phone
                </label>
                <input
                  id="set-biz-phone"
                  type="tel"
                  value={form.defaultBusiness.phone}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      defaultBusiness: { ...prev.defaultBusiness, phone: e.target.value },
                    }))
                  }
                  placeholder="+1 (555) 234-5678"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="set-biz-web" className={labelClass}>
                  Website
                </label>
                <input
                  id="set-biz-web"
                  type="text"
                  value={form.defaultBusiness.website}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      defaultBusiness: { ...prev.defaultBusiness, website: e.target.value },
                    }))
                  }
                  placeholder="https://acmestudio.com"
                  className={inputClass}
                />
                {errors.website && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.website}</p>
                )}
              </div>

              <div>
                <label htmlFor="set-biz-taxid" className={labelClass}>
                  Tax / GST / VAT ID
                </label>
                <input
                  id="set-biz-taxid"
                  type="text"
                  value={form.defaultBusiness.taxId || ''}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      defaultBusiness: { ...prev.defaultBusiness, taxId: e.target.value },
                    }))
                  }
                  placeholder="Optional tax registration number"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="set-biz-addr" className={labelClass}>
                  Business Address
                </label>
                <textarea
                  id="set-biz-addr"
                  rows={2}
                  value={form.defaultBusiness.address}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      defaultBusiness: { ...prev.defaultBusiness, address: e.target.value },
                    }))
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Billing Preferences */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-4 font-display text-base font-semibold text-slate-900 dark:text-white">
            Invoice Numbering & Billing Defaults
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="set-currency" className={labelClass}>
                Default Currency
              </label>
              <select
                id="set-currency"
                value={form.defaultCurrency}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, defaultCurrency: e.target.value }))
                }
                className={inputClass}
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} — {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="set-tax" className={labelClass}>
                Default Tax Rate (%)
              </label>
              <input
                id="set-tax"
                type="number"
                min={0}
                max={100}
                step="any"
                value={form.defaultTaxRate}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    defaultTaxRate: clampNumber(Number(e.target.value), 0, 100),
                  }))
                }
                className={`${inputClass} font-mono tabular-nums`}
              />
            </div>

            <div>
              <label htmlFor="set-format" className={labelClass}>
                Invoice Numbering Format
              </label>
              <input
                id="set-format"
                type="text"
                value={form.invoiceNumberFormat}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, invoiceNumberFormat: e.target.value }))
                }
                className={`${inputClass} font-mono`}
              />
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Tokens: {'{YYYY}'}, {'{MM}'}, {'{NNNN}'}, {'{NNN}'}. Preview:{' '}
                <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                  {previewNumber}
                </span>
              </p>
              {errors.format && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.format}</p>
              )}
            </div>

            <div>
              <label htmlFor="set-seq" className={labelClass}>
                Next Invoice Sequence Number
              </label>
              <input
                id="set-seq"
                type="number"
                min={1}
                step={1}
                value={form.nextInvoiceSequence}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    nextInvoiceSequence: Math.max(1, Math.floor(Number(e.target.value) || 1)),
                  }))
                }
                className={`${inputClass} font-mono tabular-nums`}
              />
            </div>

            <div>
              <label htmlFor="set-template" className={labelClass}>
                Default Invoice Design
              </label>
              <select
                id="set-template"
                value={form.defaultTemplate === 'minimal' ? 'simple' : form.defaultTemplate}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    defaultTemplate: e.target.value as InvoiceTemplate,
                  }))
                }
                className={inputClass}
              >
                <option value="simple">Simple</option>
                <option value="modern">Modern</option>
                <option value="professional">Professional</option>
                <option value="classic">Classic</option>
                <option value="executive">Executive</option>
              </select>
            </div>

            <div>
              <label htmlFor="set-accent" className={labelClass}>
                Default Accent Color
              </label>
              <select
                id="set-accent"
                value={form.defaultAccentColor || '#2563EB'}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    defaultAccentColor: e.target.value,
                  }))
                }
                className={inputClass}
              >
                <option value="#2563EB">Cobalt Blue</option>
                <option value="#0F172A">Slate Charcoal</option>
                <option value="#059669">Emerald Green</option>
                <option value="#4F46E5">Indigo</option>
                <option value="#B91C1C">Crimson</option>
              </select>
            </div>

            <div>
              <label htmlFor="set-theme" className={labelClass}>
                Theme Preference
              </label>
              <select
                id="set-theme"
                value={form.theme}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    theme: e.target.value as ThemePreference,
                  }))
                }
                className={inputClass}
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="system">System Default</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="set-payment" className={labelClass}>
                Default Payment Instructions
              </label>
              <textarea
                id="set-payment"
                rows={2}
                value={form.defaultPaymentInstructions}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, defaultPaymentInstructions: e.target.value }))
                }
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="set-terms" className={labelClass}>
                Default Terms & Conditions
              </label>
              <textarea
                id="set-terms"
                rows={2}
                value={form.defaultTerms}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, defaultTerms: e.target.value }))
                }
                className={inputClass}
              />
            </div>
          </div>
        </section>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <Save className="h-4 w-4" />
            <span>Save Settings</span>
          </button>
        </div>
      </form>

      <ConfirmModal
        isOpen={resetModalOpen}
        title="Reset Settings to Defaults"
        message="This will clear your saved default business details, logo, and custom numbering preferences. Your saved invoices will remain untouched."
        confirmLabel="Reset Settings"
        onConfirm={handleResetDefaults}
        onCancel={() => setResetModalOpen(false)}
      />
    </div>
  );
};
