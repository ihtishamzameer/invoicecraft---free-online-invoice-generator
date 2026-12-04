import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Download,
  Eye,
  PenLine,
  Plus,
  Printer,
  RotateCcw,
  Save,
  Trash2,
} from 'lucide-react';
import { useAppStore } from '../../context/AppContext';
import {
  DiscountType,
  InvoiceDocument,
  InvoiceStatus,
  InvoiceTemplate,
} from '../../types/invoice';
import {
  calculateDocumentTotals,
  calculateLineTotal,
  clampNumber,
  createId,
} from '../../utils/calculations';
import { CURRENCIES } from '../../utils/currencies';
import { formatMoney, isValidEmail, isValidUrl } from '../../utils/formatters';
import { normalizeTemplate } from '../../utils/templates';
import { LogoUploader } from '../common/LogoUploader';
import { DocumentPreview, PreviewDocumentData } from './DocumentPreview';
import { TemplateSelector } from './TemplateSelector';

interface InvoiceBuilderProps {
  initialTemplate?: InvoiceTemplate;
  initialTaxRate?: number;
}

export const InvoiceBuilder: React.FC<InvoiceBuilderProps> = ({
  initialTemplate,
  initialTaxRate,
}) => {
  const {
    invoices,
    settings,
    editingInvoiceId,
    setEditingInvoiceId,
    createDraftInvoice,
    saveInvoice,
    notify,
  } = useAppStore();

  const [draft, setDraft] = useState<InvoiceDocument>(() => {
    if (editingInvoiceId) {
      const found = invoices.find((inv) => inv.id === editingInvoiceId);
      if (found) return found;
    }
    return createDraftInvoice({
      ...(initialTemplate ? { template: initialTemplate } : {}),
      ...(typeof initialTaxRate === 'number' ? { taxRate: initialTaxRate } : {}),
    });
  });

  const [mobileView, setMobileView] = useState<'edit' | 'preview'>('edit');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isDownloading, setIsDownloading] = useState(false);

  // Sync when editingInvoiceId changes externally (e.g., from Dashboard / History / Quote conversion)
  useEffect(() => {
    if (editingInvoiceId) {
      const found = invoices.find((inv) => inv.id === editingInvoiceId);
      if (found) {
        setDraft(found);
        setErrors({});
      }
    }
  }, [editingInvoiceId, invoices]);

  const totals = calculateDocumentTotals(
    draft.items,
    draft.taxRate,
    draft.discountType,
    draft.discountValue
  );

  const previewData: PreviewDocumentData = {
    kind: 'invoice',
    documentNumber: draft.invoiceNumber,
    primaryDateLabel: 'Issue Date',
    primaryDate: draft.issueDate,
    secondaryDateLabel: 'Due Date',
    secondaryDate: draft.dueDate,
    statusLabel: draft.status,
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
    paymentInstructions: draft.paymentInstructions,
    terms: draft.terms,
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!draft.invoiceNumber.trim()) {
      nextErrors.invoiceNumber = 'Invoice number is required.';
    }
    if (!draft.business.name.trim()) {
      nextErrors.businessName = 'Please enter your business or your name.';
    }
    if (!draft.client.name.trim() && !draft.client.company.trim()) {
      nextErrors.clientName = 'Please enter a client name or company name.';
    }
    if (!isValidEmail(draft.business.email)) {
      nextErrors.businessEmail = 'Enter a valid business email address.';
    }
    if (!isValidEmail(draft.client.email)) {
      nextErrors.clientEmail = 'Enter a valid client email address.';
    }
    if (!isValidUrl(draft.business.website)) {
      nextErrors.businessWebsite = 'Enter a valid website URL.';
    }
    if (draft.items.length === 0) {
      nextErrors.items = 'Add at least one line item.';
    } else if (draft.items.some((item) => !item.description.trim())) {
      nextErrors.items = 'Every line item needs a description.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) {
      notify('Please fix the highlighted fields before saving.', 'error');
      return;
    }
    const isExisting = invoices.some((inv) => inv.id === draft.id);
    const saved = saveInvoice(draft, !isExisting);
    setDraft(saved);
    setEditingInvoiceId(saved.id);
    notify(isExisting ? `Invoice ${saved.invoiceNumber} updated.` : `Invoice ${saved.invoiceNumber} saved.`);
  };

  const handleDownloadPdf = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    try {
      const { downloadDocumentPdf } = await import('../../utils/pdfExport');
      const filename = await downloadDocumentPdf(previewData);
      notify(`Downloaded ${filename}.`);
    } catch {
      notify('Could not generate PDF file. Try using Print instead.', 'error');
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    setEditingInvoiceId(null);
    setDraft(
      createDraftInvoice({
        ...(initialTemplate ? { template: initialTemplate } : {}),
        ...(typeof initialTaxRate === 'number' ? { taxRate: initialTaxRate } : {}),
      })
    );
    setErrors({});
    notify('Started a fresh invoice draft.', 'info');
  };

  const updateBusiness = (field: keyof InvoiceDocument['business'], value: string) => {
    setDraft((prev) => ({
      ...prev,
      business: { ...prev.business, [field]: value },
    }));
  };

  const updateClient = (field: keyof InvoiceDocument['client'], value: string) => {
    setDraft((prev) => ({
      ...prev,
      client: { ...prev.client, [field]: value },
    }));
  };

  const addItem = () => {
    setDraft((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        { id: createId(), description: '', quantity: 1, unitPrice: 0 },
      ],
    }));
  };

  const updateItem = (id: string, field: 'description' | 'quantity' | 'unitPrice', value: string | number) => {
    setDraft((prev) => ({
      ...prev,
      items: prev.items.map((item) => {
        if (item.id !== id) return item;
        if (field === 'description') {
          return { ...item, description: String(value) };
        }
        const numeric = clampNumber(Number(value), 0);
        return { ...item, [field]: numeric };
      }),
    }));
  };

  const removeItem = (id: string) => {
    setDraft((prev) => {
      if (prev.items.length <= 1) return prev;
      return { ...prev, items: prev.items.filter((item) => item.id !== id) };
    });
  };

  const moveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= draft.items.length) return;
    setDraft((prev) => {
      const next = [...prev.items];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return { ...prev, items: next };
    });
  };

  const applyDefaults = () => {
    setDraft((prev) => ({
      ...prev,
      business: { ...settings.defaultBusiness },
      currency: settings.defaultCurrency || prev.currency,
      taxRate: settings.defaultTaxRate ?? prev.taxRate,
      template: settings.defaultTemplate || prev.template,
      accentColor: settings.defaultAccentColor || prev.accentColor || '#2563EB',
      paymentInstructions: settings.defaultPaymentInstructions || prev.paymentInstructions,
      terms: settings.defaultTerms || prev.terms,
    }));
    notify('Applied saved business defaults.', 'info');
  };

  const inputClass =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-500';
  const labelClass = 'mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300';

  return (
    <div id="generator" className="scroll-mt-20">
      {/* Toolbar */}
      <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-3">
          {/* Mobile Edit/Preview switcher */}
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 xl:hidden dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setMobileView('edit')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                mobileView === 'edit'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <PenLine className="h-3.5 w-3.5" />
              <span>Editor</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileView('preview')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                mobileView === 'preview'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Preview</span>
            </button>
          </div>

          <span className="hidden text-xs font-medium text-slate-500 xl:inline dark:text-slate-400">
            Invoice #{draft.invoiceNumber}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>New Draft</span>
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100 whitespace-nowrap shrink-0 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save Invoice</span>
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isDownloading}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{isDownloading ? 'Generating...' : 'Download PDF'}</span>
          </button>
        </div>
      </div>

      {/* Design Variants Selector */}
      <div className="mb-5">
        <TemplateSelector
          template={draft.template}
          accentColor={draft.accentColor || settings.defaultAccentColor || '#2563EB'}
          onTemplateChange={(template) => setDraft((prev) => ({ ...prev, template }))}
          onAccentChange={(accentColor) => setDraft((prev) => ({ ...prev, accentColor }))}
        />
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Form Column */}
        <div
          className={`no-print space-y-6 xl:col-span-6 ${
            mobileView === 'preview' ? 'hidden xl:block' : 'block'
          }`}
        >
          {/* Business Details */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                01. Your Business Details
              </h2>
              {settings.defaultBusiness.name && (
                <button
                  type="button"
                  onClick={applyDefaults}
                  className="text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
                >
                  Load saved defaults
                </button>
              )}
            </div>

            <div className="space-y-4">
              <LogoUploader
                logo={draft.business.logo}
                onChange={(logo) => updateBusiness('logo', logo)}
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="biz-name" className={labelClass}>
                    Business / Freelancer Name *
                  </label>
                  <input
                    id="biz-name"
                    type="text"
                    value={draft.business.name}
                    onChange={(e) => updateBusiness('name', e.target.value)}
                    placeholder="Acme Studio LLC"
                    className={inputClass}
                  />
                  {errors.businessName && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.businessName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="biz-email" className={labelClass}>
                    Email
                  </label>
                  <input
                    id="biz-email"
                    type="email"
                    value={draft.business.email}
                    onChange={(e) => updateBusiness('email', e.target.value)}
                    placeholder="billing@acmestudio.com"
                    className={inputClass}
                  />
                  {errors.businessEmail && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.businessEmail}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="biz-phone" className={labelClass}>
                    Phone
                  </label>
                  <input
                    id="biz-phone"
                    type="tel"
                    value={draft.business.phone}
                    onChange={(e) => updateBusiness('phone', e.target.value)}
                    placeholder="+1 (555) 234-5678"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="biz-website" className={labelClass}>
                    Website
                  </label>
                  <input
                    id="biz-website"
                    type="text"
                    value={draft.business.website}
                    onChange={(e) => updateBusiness('website', e.target.value)}
                    placeholder="https://acmestudio.com"
                    className={inputClass}
                  />
                  {errors.businessWebsite && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.businessWebsite}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="biz-taxid" className={labelClass}>
                    Tax / GST / VAT ID (Optional)
                  </label>
                  <input
                    id="biz-taxid"
                    type="text"
                    value={draft.business.taxId || ''}
                    onChange={(e) => updateBusiness('taxId', e.target.value)}
                    placeholder="GSTIN / EIN / VAT"
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="biz-address" className={labelClass}>
                    Business Address
                  </label>
                  <textarea
                    id="biz-address"
                    rows={2}
                    value={draft.business.address}
                    onChange={(e) => updateBusiness('address', e.target.value)}
                    placeholder="120 Market Street, Suite 400&#10;San Francisco, CA 94105"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Client Details */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-4 font-display text-base font-semibold text-slate-900 dark:text-white">
              02. Client Details
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="client-name" className={labelClass}>
                  Customer Name *
                </label>
                <input
                  id="client-name"
                  type="text"
                  value={draft.client.name}
                  onChange={(e) => updateClient('name', e.target.value)}
                  placeholder="Sarah Jenkins"
                  className={inputClass}
                />
                {errors.clientName && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.clientName}</p>
                )}
              </div>

              <div>
                <label htmlFor="client-company" className={labelClass}>
                  Company Name
                </label>
                <input
                  id="client-company"
                  type="text"
                  value={draft.client.company}
                  onChange={(e) => updateClient('company', e.target.value)}
                  placeholder="Northwind Traders"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="client-email" className={labelClass}>
                  Client Email
                </label>
                <input
                  id="client-email"
                  type="email"
                  value={draft.client.email}
                  onChange={(e) => updateClient('email', e.target.value)}
                  placeholder="accounts@northwind.com"
                  className={inputClass}
                />
                {errors.clientEmail && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.clientEmail}</p>
                )}
              </div>

              <div>
                <label htmlFor="client-phone" className={labelClass}>
                  Client Phone
                </label>
                <input
                  id="client-phone"
                  type="tel"
                  value={draft.client.phone}
                  onChange={(e) => updateClient('phone', e.target.value)}
                  placeholder="+1 (555) 987-6543"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="client-address" className={labelClass}>
                  Billing Address
                </label>
                <textarea
                  id="client-address"
                  rows={2}
                  value={draft.client.address}
                  onChange={(e) => updateClient('address', e.target.value)}
                  placeholder="450 Lexington Ave&#10;New York, NY 10017"
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* Invoice Metadata */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-4 font-display text-base font-semibold text-slate-900 dark:text-white">
              03. Invoice Details
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="inv-number" className={labelClass}>
                  Invoice Number *
                </label>
                <input
                  id="inv-number"
                  type="text"
                  value={draft.invoiceNumber}
                  onChange={(e) => setDraft((prev) => ({ ...prev, invoiceNumber: e.target.value }))}
                  className={`${inputClass} font-mono`}
                />
                {errors.invoiceNumber && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.invoiceNumber}</p>
                )}
              </div>

              <div>
                <label htmlFor="inv-currency" className={labelClass}>
                  Currency
                </label>
                <select
                  id="inv-currency"
                  value={draft.currency}
                  onChange={(e) => setDraft((prev) => ({ ...prev, currency: e.target.value }))}
                  className={inputClass}
                >
                  {CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} — {c.name} ({c.symbol.trim()})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="inv-issue-date" className={labelClass}>
                  Issue Date
                </label>
                <input
                  id="inv-issue-date"
                  type="date"
                  value={draft.issueDate}
                  onChange={(e) => setDraft((prev) => ({ ...prev, issueDate: e.target.value }))}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="inv-due-date" className={labelClass}>
                  Due Date
                </label>
                <input
                  id="inv-due-date"
                  type="date"
                  value={draft.dueDate}
                  onChange={(e) => setDraft((prev) => ({ ...prev, dueDate: e.target.value }))}
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="inv-status" className={labelClass}>
                  Payment Status
                </label>
                <select
                  id="inv-status"
                  value={draft.status}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, status: e.target.value as InvoiceStatus }))
                  }
                  className={inputClass}
                >
                  <option value="unpaid">Unpaid</option>
                  <option value="paid">Paid</option>
                  <option value="overdue">Overdue</option>
                </select>
              </div>
            </div>
          </section>

          {/* Line Items */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                04. Line Items
              </h2>
              <button
                type="button"
                onClick={addItem}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Item</span>
              </button>
            </div>

            {errors.items && (
              <p className="mb-3 text-xs font-medium text-red-600 dark:text-red-400">{errors.items}</p>
            )}

            <div className="space-y-3">
              {draft.items.map((item, idx) => {
                const lineTotal = calculateLineTotal(item);
                return (
                  <div
                    key={item.id}
                    className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                      <div className="sm:col-span-6">
                        <label
                          htmlFor={`item-desc-${item.id}`}
                          className="mb-1 block text-[11px] font-medium text-slate-500 dark:text-slate-400"
                        >
                          Description
                        </label>
                        <input
                          id={`item-desc-${item.id}`}
                          type="text"
                          value={item.description}
                          onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                          placeholder="Website design & development"
                          className={inputClass}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3 sm:col-span-4">
                        <div>
                          <label
                            htmlFor={`item-qty-${item.id}`}
                            className="mb-1 block text-[11px] font-medium text-slate-500 dark:text-slate-400"
                          >
                            Qty
                          </label>
                          <input
                            id={`item-qty-${item.id}`}
                            type="number"
                            min={0}
                            step="any"
                            value={item.quantity}
                            onChange={(e) => updateItem(item.id, 'quantity', e.target.value)}
                            className={`${inputClass} font-mono tabular-nums`}
                          />
                        </div>
                        <div>
                          <label
                            htmlFor={`item-price-${item.id}`}
                            className="mb-1 block text-[11px] font-medium text-slate-500 dark:text-slate-400"
                          >
                            Unit Price
                          </label>
                          <input
                            id={`item-price-${item.id}`}
                            type="number"
                            min={0}
                            step="any"
                            value={item.unitPrice}
                            onChange={(e) => updateItem(item.id, 'unitPrice', e.target.value)}
                            className={`${inputClass} font-mono tabular-nums`}
                          />
                        </div>
                      </div>

                      <div className="flex items-end justify-between gap-2 sm:col-span-2 sm:flex-col sm:items-end">
                        <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                          {formatMoney(lineTotal, draft.currency)}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => moveItem(idx, -1)}
                            disabled={idx === 0}
                            aria-label="Move item up"
                            className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700 disabled:opacity-30 dark:hover:bg-slate-700 dark:hover:text-slate-200"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveItem(idx, 1)}
                            disabled={idx === draft.items.length - 1}
                            aria-label="Move item down"
                            className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700 disabled:opacity-30 dark:hover:bg-slate-700 dark:hover:text-slate-200"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            disabled={draft.items.length <= 1}
                            aria-label="Remove item"
                            className="rounded p-1 text-red-500 hover:bg-red-50 disabled:opacity-30 dark:text-red-400 dark:hover:bg-red-950/40"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Calculations & Notes */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-4 font-display text-base font-semibold text-slate-900 dark:text-white">
              05. Taxes, Discounts & Notes
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="inv-tax" className={labelClass}>
                  Tax Rate (%)
                </label>
                <input
                  id="inv-tax"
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
                <label htmlFor="inv-discount-type" className={labelClass}>
                  Discount Type
                </label>
                <select
                  id="inv-discount-type"
                  value={draft.discountType}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      discountType: e.target.value as DiscountType,
                    }))
                  }
                  className={inputClass}
                >
                  <option value="percentage">Percentage (%)</option>
                  <option value="fixed">Fixed Amount</option>
                </select>
              </div>

              <div>
                <label htmlFor="inv-discount-val" className={labelClass}>
                  Discount Value
                </label>
                <input
                  id="inv-discount-val"
                  type="number"
                  min={0}
                  max={draft.discountType === 'percentage' ? 100 : undefined}
                  step="any"
                  value={draft.discountValue}
                  onChange={(e) => {
                    const max = draft.discountType === 'percentage' ? 100 : Number.MAX_SAFE_INTEGER;
                    setDraft((prev) => ({
                      ...prev,
                      discountValue: clampNumber(Number(e.target.value), 0, max),
                    }));
                  }}
                  className={`${inputClass} font-mono tabular-nums`}
                />
              </div>
            </div>

            {/* Live Breakdown Bar */}
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-200 pt-4 text-xs sm:grid-cols-4 dark:border-slate-800">
              <div>
                <span className="text-slate-500 dark:text-slate-400">Subtotal</span>
                <p className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums dark:text-white">
                  {formatMoney(totals.subtotal, draft.currency)}
                </p>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400">Discount</span>
                <p className="mt-0.5 font-mono font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
                  -{formatMoney(totals.discountAmount, draft.currency)}
                </p>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400">Tax</span>
                <p className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums dark:text-white">
                  {formatMoney(totals.taxAmount, draft.currency)}
                </p>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400">Total</span>
                <p className="mt-0.5 font-mono text-sm font-bold text-blue-600 tabular-nums dark:text-blue-400">
                  {formatMoney(totals.total, draft.currency)}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4 border-t border-slate-200 pt-4 dark:border-slate-800">
              <div>
                <label htmlFor="inv-payment" className={labelClass}>
                  Payment Instructions
                </label>
                <textarea
                  id="inv-payment"
                  rows={2}
                  value={draft.paymentInstructions}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, paymentInstructions: e.target.value }))
                  }
                  placeholder="Bank Name, Account / IBAN, or payment link..."
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="inv-notes" className={labelClass}>
                  Notes
                </label>
                <textarea
                  id="inv-notes"
                  rows={2}
                  value={draft.notes}
                  onChange={(e) => setDraft((prev) => ({ ...prev, notes: e.target.value }))}
                  placeholder="Thank you for your partnership."
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="inv-terms" className={labelClass}>
                  Terms & Conditions
                </label>
                <textarea
                  id="inv-terms"
                  rows={2}
                  value={draft.terms}
                  onChange={(e) => setDraft((prev) => ({ ...prev, terms: e.target.value }))}
                  placeholder="Payment is due within 14 days..."
                  className={inputClass}
                />
              </div>
            </div>
          </section>
        </div>

        {/* Live A4 Preview Column */}
        <div
          className={`print-preview-pane xl:col-span-6 ${
            mobileView === 'edit' ? 'hidden xl:block' : 'block'
          }`}
        >
          <div className="xl:sticky xl:top-20">
            <div className="no-print mb-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Live A4 Preview ({normalizeTemplate(draft.template)} design)</span>
              <span>Ready for PDF export</span>
            </div>
            <DocumentPreview data={previewData} />
          </div>
        </div>
      </div>

      {/* Mobile Quick Total & Download Bar */}
      <div className="no-print mt-4 flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 xl:hidden dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Invoice Total
          </span>
          <span className="font-mono text-base font-bold text-slate-900 tabular-nums dark:text-white">
            {formatMoney(totals.total, draft.currency)}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileView(mobileView === 'edit' ? 'preview' : 'edit')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {mobileView === 'edit' ? (
              <>
                <Eye className="h-3.5 w-3.5" />
                <span>Preview</span>
              </>
            ) : (
              <>
                <PenLine className="h-3.5 w-3.5" />
                <span>Edit</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isDownloading}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{isDownloading ? 'Generating...' : 'PDF'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
