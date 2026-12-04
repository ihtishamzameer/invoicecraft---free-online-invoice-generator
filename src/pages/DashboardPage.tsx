import React, { useMemo } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  FilePlus2,
  FileText,
  PenSquare,
} from 'lucide-react';
import { AdSlot } from '../components/common/AdSlot';
import { StatusLabel } from '../components/common/StatusLabel';
import { useAppStore } from '../context/AppContext';
import { useSeo } from '../hooks/useSeo';
import { Link, useRouter } from '../router/Router';
import { calculateDocumentTotals, resolveEffectiveStatus } from '../utils/calculations';
import { formatDisplayDate, formatMoney } from '../utils/formatters';

export const DashboardPage: React.FC = () => {
  const { invoices, quotations, receipts, setEditingInvoiceId } = useAppStore();
  const { navigate } = useRouter();

  useSeo({
    title: 'Billing Dashboard – InvoiceGenTool',
    description:
      'Monitor your total invoiced revenue, paid, unpaid, and overdue invoices, and manage recent client billing inside InvoiceGenTool.',
    path: '/dashboard',
    noindex: true,
  });

  const stats = useMemo(() => {
    let paidCount = 0;
    let unpaidCount = 0;
    let overdueCount = 0;
    const totalsByCurrency: Record<string, number> = {};

    invoices.forEach((inv) => {
      const effective = resolveEffectiveStatus(inv);
      if (effective === 'paid') paidCount += 1;
      else if (effective === 'overdue') overdueCount += 1;
      else unpaidCount += 1;

      const calc = calculateDocumentTotals(
        inv.items,
        inv.taxRate,
        inv.discountType,
        inv.discountValue
      );
      totalsByCurrency[inv.currency] = (totalsByCurrency[inv.currency] || 0) + calc.total;
    });

    const currencyEntries = Object.entries(totalsByCurrency);

    return {
      totalCount: invoices.length,
      paidCount,
      unpaidCount,
      overdueCount,
      currencyEntries,
    };
  }, [invoices]);

  const recentInvoices = useMemo(() => {
    return [...invoices]
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, 8);
  }, [invoices]);

  const handleQuickCreate = () => {
    setEditingInvoiceId(null);
    navigate('/#generator', { scrollTop: false });
  };

  const handleEdit = (id: string) => {
    setEditingInvoiceId(id);
    navigate('/#generator', { scrollTop: false });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Billing Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Overview of your saved invoices, payment statuses, and recent activity.
          </p>
        </div>

        <button
          type="button"
          onClick={handleQuickCreate}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
        >
          <FilePlus2 className="h-4 w-4" />
          <span>Quick Create Invoice</span>
        </button>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Total Invoices</span>
            <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
            {stats.totalCount}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:col-span-2 lg:col-span-1 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Total Invoiced</span>
          </div>
          {stats.currencyEntries.length === 0 ? (
            <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
              $0.00
            </p>
          ) : (
            <div className="mt-2 space-y-0.5">
              {stats.currencyEntries.map(([code, amount]) => (
                <p
                  key={code}
                  className="font-mono text-lg font-bold text-slate-900 tabular-nums dark:text-white"
                >
                  {formatMoney(amount, code)}
                </p>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Paid Invoices</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
            {stats.paidCount}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Unpaid Invoices</span>
            <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-amber-700 tabular-nums dark:text-amber-400">
            {stats.unpaidCount}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Overdue Invoices</span>
            <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-red-700 tabular-nums dark:text-red-400">
            {stats.overdueCount}
          </p>
        </div>
      </div>

      {/* Recent Invoices Table */}
      <section className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            Recent Invoices
          </h2>
          <Link
            to="/invoices"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            <span>View all history</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {recentInvoices.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <FileText className="mx-auto h-10 w-10 text-slate-300 dark:text-slate-700" />
            <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
              No saved invoices yet
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Create and save your first invoice to start tracking totals and payment statuses.
            </p>
            <button
              type="button"
              onClick={handleQuickCreate}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <FilePlus2 className="h-3.5 w-3.5" />
              <span>Create Your First Invoice</span>
            </button>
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
                  <th className="px-5 py-3 text-right">Amount</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {recentInvoices.map((inv) => {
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
                      <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">
                        {inv.client.company || inv.client.name || 'Unnamed Client'}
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
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleEdit(inv.id)}
                          className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium text-blue-600 transition-colors hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/50"
                        >
                          <PenSquare className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Secondary Tool Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Link
          to="/quotation-generator"
          className="rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-blue-500 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500"
        >
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Saved Quotations
          </p>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
              {quotations.length}
            </span>
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              Open Quotation Generator →
            </span>
          </div>
        </Link>

        <Link
          to="/receipt-generator"
          className="rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-blue-500 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500"
        >
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Saved Receipts
          </p>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
              {receipts.length}
            </span>
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              Open Receipt Generator →
            </span>
          </div>
        </Link>
      </div>

      <AdSlot slotName="dashboard-bottom" />
    </div>
  );
};
