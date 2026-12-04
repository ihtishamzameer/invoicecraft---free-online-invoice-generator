import React, { useState } from 'react';
import { Download, Eye, PenLine, Plus, Printer, RotateCcw, Save, Trash2 } from 'lucide-react';
import { AdSlot } from '../components/common/AdSlot';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { LogoUploader } from '../components/common/LogoUploader';
import { DocumentPreview, PreviewDocumentData } from '../components/invoice/DocumentPreview';
import { TemplateSelector } from '../components/invoice/TemplateSelector';
import { useAppStore } from '../context/AppContext';
import { useSeo } from '../hooks/useSeo';
import { ReceiptDocument } from '../types/invoice';
import {
  calculateDocumentTotals,
  calculateLineTotal,
  clampNumber,
  createId,
  formatInvoiceNumber,
  getTodayISO,
} from '../utils/calculations';
import { CURRENCIES } from '../utils/currencies';
import { formatDisplayDate, formatMoney } from '../utils/formatters';

export const ReceiptGeneratorPage: React.FC = () => {
  const { receipts, settings, saveReceipt, deleteReceipt, notify } = useAppStore();

  const createBlankReceipt = (): ReceiptDocument => {
    const num = formatInvoiceNumber('REC-{YYYY}-{NNN}', receipts.length + 1);
    return {
      id: createId(),
      receiptNumber: num,
      paymentDate: getTodayISO(),
      paymentMethod: 'Bank Transfer',
      referenceNumber: '',
      currency: settings.defaultCurrency || 'USD',
      template: settings.defaultTemplate || 'modern',
      accentColor: settings.defaultAccentColor || '#2563EB',
      business: { ...settings.defaultBusiness },
      client: { name: '', company: '', email: '', phone: '', address: '' },
      items: [{ id: createId(), description: 'Consulting Services Payment', quantity: 1, unitPrice: 500 }],
      taxRate: settings.defaultTaxRate ?? 0,
      discountType: 'percentage',
      discountValue: 0,
      amountPaid: 500,
      notes: 'Payment received in full. Thank you for your business.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  };

  const [draft, setDraft] = useState<ReceiptDocument>(createBlankReceipt);
  const [mobileView, setMobileView] = useState<'edit' | 'preview'>('edit');
  const [deleteTarget, setDeleteTarget] = useState<ReceiptDocument | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const previewData: PreviewDocumentData = {
    kind: 'receipt',
    documentNumber: draft.receiptNumber,
    primaryDateLabel: 'Payment Date',
    primaryDate: draft.paymentDate,
    statusLabel: 'Paid',
    paymentMethod: draft.paymentMethod,
    referenceNumber: draft.referenceNumber,
    amountPaid: draft.amountPaid,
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
    title: 'Free Receipt Generator – Payment Receipt Maker & PDF | InvoiceGenTool',
    description:
      'Generate official payment receipts online for free with InvoiceGenTool. Record payment method, reference number, and amount paid, then download A4 PDF receipts.',
    keywords:
      'receipt generator, free payment receipt maker, printable receipt pdf, cash receipt template online, customer payment receipt',
    breadcrumbLabel: 'Receipt Generator',
    path: '/receipt-generator',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'InvoiceGenTool Receipt Generator',
      url: 'https://invoicegentool.netlify.app/receipt-generator',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
  });

  const computedTotal = calculateDocumentTotals(
    draft.items,
    draft.taxRate,
    draft.discountType,
    draft.discountValue
  ).total;

  const handleSave = () => {
    if (!draft.receiptNumber.trim()) {
      notify('Please enter a receipt number.', 'error');
      return;
    }
    const saved = saveReceipt(draft);
    setDraft(saved);
    notify(`Receipt ${saved.receiptNumber} saved.`);
  };

  const inputClass =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100';
  const labelClass = 'mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300';

  return (
    <div className="space-y-6">
      <div className="no-print">
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Receipt Generator
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Issue professional payment confirmation receipts with itemized breakdowns and download A4 PDFs.
        </p>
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
            Receipt #{draft.receiptNumber}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setDraft(createBlankReceipt())}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>New Receipt</span>
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save Receipt</span>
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
              Issuer & Payer Details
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
                  <label className={labelClass}>Business Name</label>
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
                  <label className={labelClass}>Business Email</label>
                  <input
                    type="email"
                    value={draft.business.email}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        business: { ...prev.business, email: e.target.value },
                      }))
                    }
                    placeholder="billing@acmestudio.com"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Received From (Customer)</label>
                  <input
                    type="text"
                    value={draft.client.name}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        client: { ...prev.client, name: e.target.value },
                      }))
                    }
                    placeholder="Alex Rivera"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Customer Company</label>
                  <input
                    type="text"
                    value={draft.client.company}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        client: { ...prev.client, company: e.target.value },
                      }))
                    }
                    placeholder="Rivera Consulting"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-4 font-display text-base font-semibold text-slate-900 dark:text-white">
              Payment Details
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Receipt Number</label>
                <input
                  type="text"
                  value={draft.receiptNumber}
                  onChange={(e) => setDraft((prev) => ({ ...prev, receiptNumber: e.target.value }))}
                  className={`${inputClass} font-mono`}
                />
              </div>
              <div>
                <label className={labelClass}>Payment Date</label>
                <input
                  type="date"
                  value={draft.paymentDate}
                  onChange={(e) => setDraft((prev) => ({ ...prev, paymentDate: e.target.value }))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Payment Method</label>
                <select
                  value={draft.paymentMethod}
                  onChange={(e) => setDraft((prev) => ({ ...prev, paymentMethod: e.target.value }))}
                  className={inputClass}
                >
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Credit / Debit Card">Credit / Debit Card</option>
                  <option value="Cash">Cash</option>
                  <option value="PayPal / Online">PayPal / Online</option>
                  <option value="Check">Check</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Transaction Reference #</label>
                <input
                  type="text"
                  value={draft.referenceNumber}
                  onChange={(e) => setDraft((prev) => ({ ...prev, referenceNumber: e.target.value }))}
                  placeholder="TXN-984312"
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
                <div className="flex items-center justify-between">
                  <label className={labelClass}>Amount Paid</label>
                  <button
                    type="button"
                    onClick={() => setDraft((prev) => ({ ...prev, amountPaid: computedTotal }))}
                    className="mb-1.5 text-[11px] font-medium text-blue-600 hover:underline dark:text-blue-400"
                  >
                    Match total
                  </button>
                </div>
                <input
                  type="number"
                  min={0}
                  step="any"
                  value={draft.amountPaid}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      amountPaid: clampNumber(Number(e.target.value), 0),
                    }))
                  }
                  className={`${inputClass} font-mono tabular-nums`}
                />
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Receipt Items
              </h2>
              <button
                type="button"
                onClick={() =>
                  setDraft((prev) => ({
                    ...prev,
                    items: [...prev.items, { id: createId(), description: '', quantity: 1, unitPrice: 0 }],
                  }))
                }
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
                      placeholder="Description"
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
                      aria-label="Remove receipt item"
                      className="rounded p-1 text-red-500 hover:bg-red-50 disabled:opacity-30 dark:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <label className={labelClass}>Notes</label>
              <textarea
                rows={2}
                value={draft.notes}
                onChange={(e) => setDraft((prev) => ({ ...prev, notes: e.target.value }))}
                className={inputClass}
              />
            </div>
          </section>
        </div>

        <div className={`print-preview-pane xl:col-span-6 ${mobileView === 'edit' ? 'hidden xl:block' : 'block'}`}>
          <DocumentPreview data={previewData} />
        </div>
      </div>

      {receipts.length > 0 && (
        <section className="no-print rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-800">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              Saved Receipts ({receipts.length})
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="px-5 py-3">Receipt #</th>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Payment Date</th>
                  <th className="px-5 py-3">Method</th>
                  <th className="px-5 py-3 text-right">Amount Paid</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {receipts.map((r) => (
                  <tr key={r.id}>
                    <td className="px-5 py-3 font-mono text-xs font-semibold">{r.receiptNumber}</td>
                    <td className="px-5 py-3">{r.client.company || r.client.name || 'Unnamed'}</td>
                    <td className="px-5 py-3 font-mono text-xs text-slate-500">
                      {formatDisplayDate(r.paymentDate)}
                    </td>
                    <td className="px-5 py-3 text-xs text-slate-600 dark:text-slate-300">
                      {r.paymentMethod}
                    </td>
                    <td className="px-5 py-3 text-right font-mono text-xs font-semibold tabular-nums">
                      {formatMoney(r.amountPaid, r.currency)}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => setDraft(r)}
                          className="text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
                        >
                          Load
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(r)}
                          className="text-xs font-medium text-red-600 hover:underline dark:text-red-400"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <AdSlot slotName="receipt-bottom" />

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Receipt"
        message={
          deleteTarget ? `Delete receipt ${deleteTarget.receiptNumber}? This cannot be undone.` : ''
        }
        confirmLabel="Delete"
        onConfirm={() => {
          if (deleteTarget) {
            deleteReceipt(deleteTarget.id);
            setDeleteTarget(null);
            notify('Receipt deleted.', 'info');
          }
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
