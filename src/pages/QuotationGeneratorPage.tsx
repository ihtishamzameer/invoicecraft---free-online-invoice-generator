import React, { useState } from 'react';
import {
  ArrowRightLeft,
  Download,
  Eye,
  PenLine,
  Plus,
  Printer,
  RotateCcw,
  Save,
  Trash2,
} from 'lucide-react';
import { AdSlot } from '../components/common/AdSlot';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { LogoUploader } from '../components/common/LogoUploader';
import { DocumentPreview, PreviewDocumentData } from '../components/invoice/DocumentPreview';
import { TemplateSelector } from '../components/invoice/TemplateSelector';
import { useAppStore } from '../context/AppContext';
import { useSeo } from '../hooks/useSeo';
import { useRouter } from '../router/Router';
import { DiscountType, QuotationDocument } from '../types/invoice';
import {
  addDaysISO,
  calculateDocumentTotals,
  calculateLineTotal,
  clampNumber,
  createId,
  formatInvoiceNumber,
  getTodayISO,
} from '../utils/calculations';
import { CURRENCIES } from '../utils/currencies';
import { formatDisplayDate, formatMoney } from '../utils/formatters';

export const QuotationGeneratorPage: React.FC = () => {
  const {
    quotations,
    settings,
    saveQuotation,
    deleteQuotation,
    convertQuotationToInvoice,
    notify,
  } = useAppStore();
  const { navigate } = useRouter();

  const createBlankQuote = (): QuotationDocument => {
    const today = getTodayISO();
    const num = formatInvoiceNumber('QT-{YYYY}-{NNN}', quotations.length + 1);
    return {
      id: createId(),
      quoteNumber: num,
      issueDate: today,
      validUntil: addDaysISO(today, 30),
      status: 'draft',
      currency: settings.defaultCurrency || 'USD',
      template: settings.defaultTemplate || 'modern',
      accentColor: settings.defaultAccentColor || '#2563EB',
      business: { ...settings.defaultBusiness },
      client: { name: '', company: '', email: '', phone: '', address: '' },
      items: [{ id: createId(), description: '', quantity: 1, unitPrice: 0 }],
      taxRate: settings.defaultTaxRate ?? 0,
      discountType: 'percentage',
      discountValue: 0,
      notes: '',
      terms: 'This quotation is valid for 30 days from the issue date.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  };

  const [draft, setDraft] = useState<QuotationDocument>(createBlankQuote);
  const [mobileView, setMobileView] = useState<'edit' | 'preview'>('edit');
  const [deleteTarget, setDeleteTarget] = useState<QuotationDocument | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const previewData: PreviewDocumentData = {
    kind: 'quotation',
    documentNumber: draft.quoteNumber,
    primaryDateLabel: 'Issue Date',
    primaryDate: draft.issueDate,
    secondaryDateLabel: 'Valid Until',
    secondaryDate: draft.validUntil,
    currency: draft.currency,
    template: draft.template,
    accentColor: draft.accentColor || settings.defaultAccentColor || '#2563EB',
    business: draft.business,
    client: draft.client,
    items: draft.items,
    taxRate: draft.taxRate,
    discountType: draft.discountType,
    discountValue: draft.discountValue,
    notes: draft.notes,
    terms: draft.terms,
  };

  const handleDownloadPdf = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    try {
      const { downloadDocumentPdf } = await import('../utils/pdfExport');
      const filename = await downloadDocumentPdf(previewData);
      notify(`Downloaded ${filename}.`);
    } catch {
      notify('Could not generate PDF file. Try using Print instead.', 'error');
    } finally {
      setIsDownloading(false);
    }
  };

  useSeo({
    title: 'Free Quotation Generator – Create & Download Quote PDFs | InvoiceGenTool',
    description:
      'Create professional project estimates and business quotations online for free with InvoiceGenTool. Download A4 PDF quotes or convert approved quotes into invoices.',
    keywords:
      'quotation generator, free quote maker online, business estimate pdf, price quote template, convert quote to invoice',
    breadcrumbLabel: 'Quotation Generator',
    path: '/quotation-generator',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'InvoiceGenTool Quotation Generator',
      url: 'https://invoicegentool.netlify.app/quotation-generator',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
  });

  const handleSave = () => {
    if (!draft.quoteNumber.trim()) {
      notify('Please enter a quotation number.', 'error');
      return;
    }
    const saved = saveQuotation(draft);
    setDraft(saved);
    notify(`Quotation ${saved.quoteNumber} saved.`);
  };

  const handleConvertToInvoice = () => {
    const converted = convertQuotationToInvoice(draft);
    notify(`Converted to invoice ${converted.invoiceNumber}.`);
    navigate('/#generator', { scrollTop: false });
  };

  const addItem = () => {
    setDraft((prev) => ({
      ...prev,
      items: [...prev.items, { id: createId(), description: '', quantity: 1, unitPrice: 0 }],
    }));
  };

  const inputClass =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100';
  const labelClass = 'mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300';

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Quotation Generator
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Build client estimates, download A4 quotation PDFs, or convert approved quotes directly into invoices.
          </p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 xl:hidden dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setMobileView('edit')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium ${
                mobileView === 'edit'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <PenLine className="h-3.5 w-3.5" />
              <span>Editor</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileView('preview')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium ${
                mobileView === 'preview'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Preview</span>
            </button>
          </div>
          <span className="hidden text-xs font-medium text-slate-500 xl:inline dark:text-slate-400">
            Quote #{draft.quoteNumber}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setDraft(createBlankQuote())}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>New Quote</span>
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save Quote</span>
          </button>
          <button
            type="button"
            onClick={handleConvertToInvoice}
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
          >
            <ArrowRightLeft className="h-3.5 w-3.5" />
            <span>Convert to Invoice</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isDownloading}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{isDownloading ? 'Generating...' : 'Download PDF'}</span>
          </button>
        </div>
      </div>

      <TemplateSelector
        template={draft.template}
        accentColor={draft.accentColor || settings.defaultAccentColor || '#2563EB'}
        onTemplateChange={(template) => setDraft((prev) => ({ ...prev, template }))}
        onAccentChange={(accentColor) => setDraft((prev) => ({ ...prev, accentColor }))}
      />

      {/* Split Workspace */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div
          className={`no-print space-y-5 xl:col-span-6 ${
            mobileView === 'preview' ? 'hidden xl:block' : 'block'
          }`}
        >
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-4 font-display text-base font-semibold text-slate-900 dark:text-white">
              Business & Client Information
            </h2>
            <div className="space-y-4">
              <LogoUploader
                logo={draft.business.logo}
                onChange={(logo) =>
                  setDraft((prev) => ({ ...prev, business: { ...prev.business, logo } }))
                }
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Your Business Name</label>
                  <input
                    type="text"
                    value={draft.business.name}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        business: { ...prev.business, name: e.target.value },
                      }))
                    }
                    placeholder="Acme Studio LLC"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Your Email</label>
                  <input
                    type="email"
                    value={draft.business.email}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        business: { ...prev.business, email: e.target.value },
                      }))
                    }
                    placeholder="quotes@acmestudio.com"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Client Name</label>
                  <input
                    type="text"
                    value={draft.client.name}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        client: { ...prev.client, name: e.target.value },
                      }))
                    }
                    placeholder="Jordan Lee"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Client Company</label>
                  <input
                    type="text"
                    value={draft.client.company}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        client: { ...prev.client, company: e.target.value },
                      }))
                    }
                    placeholder="Horizon Retail"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-4 font-display text-base font-semibold text-slate-900 dark:text-white">
              Quotation Metadata
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Quotation Number</label>
                <input
                  type="text"
                  value={draft.quoteNumber}
                  onChange={(e) => setDraft((prev) => ({ ...prev, quoteNumber: e.target.value }))}
                  className={`${inputClass} font-mono`}
                />
              </div>
              <div>
                <label className={labelClass}>Currency</label>
                <select
                  value={draft.currency}
                  onChange={(e) => setDraft((prev) => ({ ...prev, currency: e.target.value }))}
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
                <label className={labelClass}>Issue Date</label>
                <input
                  type="date"
                  value={draft.issueDate}
                  onChange={(e) => setDraft((prev) => ({ ...prev, issueDate: e.target.value }))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Valid Until</label>
                <input
                  type="date"
                  value={draft.validUntil}
                  onChange={(e) => setDraft((prev) => ({ ...prev, validUntil: e.target.value }))}
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Quoted Items
              </h2>
              <button
                type="button"
                onClick={addItem}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 dark:bg-blue-600"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Item</span>
              </button>
            </div>
            <div className="space-y-3">
              {draft.items.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-3 sm:grid-cols-12 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div className="sm:col-span-6">
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          items: prev.items.map((it) =>
                            it.id === item.id ? { ...it, description: e.target.value } : it
                          ),
                        }))
                      }
                      placeholder="Service or deliverable"
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <input
                      type="number"
                      min={0}
                      step="any"
                      value={item.quantity}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          items: prev.items.map((it) =>
                            it.id === item.id
                              ? { ...it, quantity: clampNumber(Number(e.target.value), 0) }
                              : it
                          ),
                        }))
                      }
                      className={`${inputClass} font-mono tabular-nums`}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <input
                      type="number"
                      min={0}
                      step="any"
                      value={item.unitPrice}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          items: prev.items.map((it) =>
                            it.id === item.id
                              ? { ...it, unitPrice: clampNumber(Number(e.target.value), 0) }
                              : it
                          ),
                        }))
                      }
                      className={`${inputClass} font-mono tabular-nums`}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 sm:col-span-2 sm:justify-end">
                    <span className="font-mono text-xs font-semibold tabular-nums">
                      {formatMoney(calculateLineTotal(item), draft.currency)}
                    </span>
                    <button
                      type="button"
                      disabled={draft.items.length <= 1}
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          items: prev.items.filter((it) => it.id !== item.id),
                        }))
                      }
                      aria-label="Remove quote item"
                      className="rounded p-1 text-red-500 hover:bg-red-50 disabled:opacity-30 dark:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 border-t border-slate-200 pt-4 sm:grid-cols-3 dark:border-slate-800">
              <div>
                <label className={labelClass}>Tax Rate (%)</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  step="any"
                  value={draft.taxRate}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      taxRate: clampNumber(Number(e.target.value), 0, 100),
                    }))
                  }
                  className={`${inputClass} font-mono tabular-nums`}
                />
              </div>
              <div>
                <label className={labelClass}>Discount Type</label>
                <select
                  value={draft.discountType}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, discountType: e.target.value as DiscountType }))
                  }
                  className={inputClass}
                >
                  <option value="percentage">Percentage (%)</option>
                  <option value="fixed">Fixed Amount</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Discount Value</label>
                <input
                  type="number"
                  min={0}
                  step="any"
                  value={draft.discountValue}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      discountValue: clampNumber(Number(e.target.value), 0),
                    }))
                  }
                  className={`${inputClass} font-mono tabular-nums`}
                />
              </div>
            </div>

            <div className="mt-4 space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
              <div>
                <label className={labelClass}>Scope Notes</label>
                <textarea
                  rows={2}
                  value={draft.notes}
                  onChange={(e) => setDraft((prev) => ({ ...prev, notes: e.target.value }))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Terms & Validity</label>
                <textarea
                  rows={2}
                  value={draft.terms}
                  onChange={(e) => setDraft((prev) => ({ ...prev, terms: e.target.value }))}
                  className={inputClass}
                />
              </div>
            </div>
          </section>
        </div>

        <div className={`print-preview-pane xl:col-span-6 ${mobileView === 'edit' ? 'hidden xl:block' : 'block'}`}>
          <DocumentPreview data={previewData} />
        </div>
      </div>

      {/* Saved Quotations */}
      {quotations.length > 0 && (
        <section className="no-print rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-800">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              Saved Quotations ({quotations.length})
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="px-5 py-3">Quote #</th>
                  <th className="px-5 py-3">Client</th>
                  <th className="px-5 py-3">Valid Until</th>
                  <th className="px-5 py-3 text-right">Total</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {quotations.map((q) => {
                  const total = calculateDocumentTotals(
                    q.items,
                    q.taxRate,
                    q.discountType,
                    q.discountValue
                  ).total;
                  return (
                    <tr key={q.id}>
                      <td className="px-5 py-3 font-mono text-xs font-semibold">{q.quoteNumber}</td>
                      <td className="px-5 py-3">{q.client.company || q.client.name || 'Unnamed'}</td>
                      <td className="px-5 py-3 font-mono text-xs text-slate-500">
                        {formatDisplayDate(q.validUntil)}
                      </td>
                      <td className="px-5 py-3 text-right font-mono text-xs font-semibold tabular-nums">
                        {formatMoney(total, q.currency)}
                      </td>
                      <td className="px-5 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setDraft(q)}
                            className="text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
                          >
                            Load
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const inv = convertQuotationToInvoice(q);
                              notify(`Converted to invoice ${inv.invoiceNumber}.`);
                              navigate('/#generator', { scrollTop: false });
                            }}
                            className="text-xs font-medium text-emerald-600 hover:underline dark:text-emerald-400"
                          >
                            To Invoice
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(q)}
                            className="text-xs font-medium text-red-600 hover:underline dark:text-red-400"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <AdSlot slotName="quotation-bottom" />

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Quotation"
        message={
          deleteTarget
            ? `Delete quotation ${deleteTarget.quoteNumber}? This cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        onConfirm={() => {
          if (deleteTarget) {
            deleteQuotation(deleteTarget.id);
            setDeleteTarget(null);
            notify('Quotation deleted.', 'info');
          }
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
