import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Eye,
  FilePlus2,
  FileText,
  PenSquare,
  Printer,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { AdSlot } from '../components/common/AdSlot';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { StatusLabel } from '../components/common/StatusLabel';
import { DocumentPreview, PreviewDocumentData } from '../components/invoice/DocumentPreview';
import { useAppStore } from '../context/AppContext';
import { useSeo } from '../hooks/useSeo';
import { useRouter } from '../router/Router';
import { InvoiceDocument, InvoiceStatus } from '../types/invoice';
import { calculateDocumentTotals, resolveEffectiveStatus } from '../utils/calculations';
import { formatDisplayDate, formatMoney } from '../utils/formatters';

type FilterTab = 'all' | InvoiceStatus;

export const HistoryPage: React.FC = () => {
  const {
    invoices,
    setEditingInvoiceId,
    duplicateInvoice,
    deleteInvoice,
    updateInvoiceStatus,
    notify,
  } = useAppStore();
  const { navigate } = useRouter();

  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterTab>('all');
  const [deleteTarget, setDeleteTarget] = useState<InvoiceDocument | null>(null);
  const [previewInvoice, setPreviewInvoice] = useState<InvoiceDocument | null>(null);

  useSeo({
    title: 'Invoice History – InvoiceGenTool',
    description:
      'Search, filter, edit, duplicate, and download your saved invoices locally inside InvoiceGenTool.',
    path: '/invoices',
    noindex: true,
  });

  const filteredInvoices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return invoices
      .filter((inv) => {
        const effective = resolveEffectiveStatus(inv);
        if (filter !== 'all' && effective !== filter) return false;
        if (!q) return true;
        return (
          inv.invoiceNumber.toLowerCase().includes(q) ||
          inv.client.name.toLowerCase().includes(q) ||
          inv.client.company.toLowerCase().includes(q) ||
          inv.client.email.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }, [invoices, searchQuery, filter]);

  const counts = useMemo(() => {
    const res = { all: invoices.length, paid: 0, unpaid: 0, overdue: 0 };
    invoices.forEach((inv) => {
      const s = resolveEffectiveStatus(inv);
      res[s] += 1;
    });
    return res;
  }, [invoices]);

  const handleEdit = (id: string) => {
    setEditingInvoiceId(id);
    navigate('/#generator', { scrollTop: false });
  };

  const handleDuplicate = (id: string) => {
    const copy = duplicateInvoice(id);
    if (copy) {
      notify(`Duplicated as ${copy.invoiceNumber}.`);
    }
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const num = deleteTarget.invoiceNumber;
    deleteInvoice(deleteTarget.id);
    setDeleteTarget(null);
    notify(`Deleted invoice ${num}.`, 'info');
  };

  const handleTogglePaid = (inv: InvoiceDocument) => {
    const next: InvoiceStatus = inv.status === 'paid' ? 'unpaid' : 'paid';
    updateInvoiceStatus(inv.id, next);
    notify(`Marked ${inv.invoiceNumber} as ${next}.`);
  };

  const toPreviewData = (inv: InvoiceDocument): PreviewDocumentData => ({
    kind: 'invoice',
    documentNumber: inv.invoiceNumber,
    primaryDateLabel: 'Issue Date',
    primaryDate: inv.issueDate,
    secondaryDateLabel: 'Due Date',
    secondaryDate: inv.dueDate,
    statusLabel: resolveEffectiveStatus(inv),
    currency: inv.currency,
    template: inv.template,
    accentColor: inv.accentColor || '#2563EB',
    business: inv.business,
    client: inv.client,
    items: inv.items,
    taxRate: inv.taxRate,
    discountType: inv.discountType,
    discountValue: inv.discountValue,
    notes: inv.notes,
    paymentInstructions: inv.paymentInstructions,
    terms: inv.terms,
  });

  const handleDownloadSaved = async (inv: InvoiceDocument) => {
    try {
      const { downloadDocumentPdf } = await import('../utils/pdfExport');
      const filename = await downloadDocumentPdf(toPreviewData(inv));
      notify(`Downloaded ${filename}.`);
    } catch {
      notify('Could not generate PDF file. Try opening Preview & Print instead.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Invoice History
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Manage all invoices stored in your browser. Search, filter, duplicate, or export PDFs anytime.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingInvoiceId(null);
            navigate('/#generator', { scrollTop: false });
          }}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
        >
          <FilePlus2 className="h-4 w-4" />
          <span>New Invoice</span>
        </button>
      </div>

      {/* Search & Segmented Status Filter */}
      <div className="no-print flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search invoice # or client..."
            aria-label="Search invoices by number or client"
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
          {(['all', 'paid', 'unpaid', 'overdue'] as FilterTab[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 ${
                filter === tab
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {tab} ({counts[tab]})
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="no-print rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        {filteredInvoices.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <FileText className="mx-auto h-10 w-10 text-slate-300 dark:text-slate-700" />
            <h2 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
              {invoices.length === 0 ? 'No saved invoices yet' : 'No matching invoices'}
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {invoices.length === 0
                ? 'Save an invoice from the generator to see it listed here.'
                : 'Try adjusting your search query or clearing the status filter.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="px-5 py-3">Invoice #</th>
                  <th className="px-5 py-3">Client</th>
                  <th className="px-5 py-3">Issue Date</th>
                  <th className="px-5 py-3">Due Date</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Total</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredInvoices.map((inv) => {
                  const status = resolveEffectiveStatus(inv);
                  const total = calculateDocumentTotals(
                    inv.items,
                    inv.taxRate,
                    inv.discountType,
                    inv.discountValue
                  ).total;

                  return (
                    <tr
                      key={inv.id}
                      className="transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                    >
                      <td className="px-5 py-3.5 font-mono text-xs font-semibold text-slate-900 tabular-nums dark:text-white">
                        {inv.invoiceNumber}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="font-medium text-slate-900 dark:text-white">
                          {inv.client.company || inv.client.name || 'Unnamed Client'}
                        </div>
                        {inv.client.name && inv.client.company && (
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {inv.client.name}
                          </div>
                        )}
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                        {formatDisplayDate(inv.issueDate)}
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                        {formatDisplayDate(inv.dueDate)}
                      </td>
                      <td className="px-5 py-3.5">
                        <StatusLabel status={status} />
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums dark:text-white">
                        {formatMoney(total, inv.currency)}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => handleTogglePaid(inv)}
                            title={inv.status === 'paid' ? 'Mark as Unpaid' : 'Mark as Paid'}
                            className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-emerald-50 hover:text-emerald-700 dark:text-slate-400 dark:hover:bg-emerald-950/40 dark:hover:text-emerald-400"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleEdit(inv.id)}
                            title="Edit invoice"
                            className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-blue-50 hover:text-blue-600 dark:text-slate-400 dark:hover:bg-blue-950/40 dark:hover:text-blue-400"
                          >
                            <PenSquare className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDuplicate(inv.id)}
                            title="Duplicate invoice"
                            className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                          >
                            <Copy className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setPreviewInvoice(inv)}
                            title="Preview invoice"
                            className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDownloadSaved(inv)}
                            title="Download PDF"
                            className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-blue-50 hover:text-blue-600 dark:text-slate-400 dark:hover:bg-blue-950/40 dark:hover:text-blue-400"
                          >
                            <Download className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(inv)}
                            title="Delete invoice"
                            className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AdSlot slotName="history-bottom" />

      {/* Preview/Print Modal for Saved Invoice */}
      {previewInvoice && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 p-4 print:static print:bg-white print:p-0">
          <div className="mx-auto max-w-4xl">
            <div className="no-print mb-3 flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
              <span className="font-mono text-sm font-semibold text-slate-900 dark:text-white">
                {previewInvoice.invoiceNumber}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadSaved(previewInvoice)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewInvoice(null)}
                  aria-label="Close preview"
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <DocumentPreview data={toPreviewData(previewInvoice)} />
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Invoice"
        message={
          deleteTarget
            ? `Are you sure you want to permanently delete invoice ${deleteTarget.invoiceNumber}? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Invoice"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
