import React from 'react';
import {
  BusinessDetails,
  ClientDetails,
  DiscountType,
  DocumentKind,
  InvoiceTemplate,
  LineItem,
} from '../../types/invoice';
import { calculateDocumentTotals, calculateLineTotal } from '../../utils/calculations';
import { formatDisplayDate, formatMoney } from '../../utils/formatters';
import { normalizeTemplate } from '../../utils/templates';

export interface PreviewDocumentData {
  kind: DocumentKind;
  documentNumber: string;
  primaryDateLabel: string;
  primaryDate: string;
  secondaryDateLabel?: string;
  secondaryDate?: string;
  statusLabel?: string;
  currency: string;
  template: InvoiceTemplate;
  accentColor?: string;
  business: BusinessDetails;
  client: ClientDetails;
  items: LineItem[];
  taxRate: number;
  discountType: DiscountType;
  discountValue: number;
  notes?: string;
  paymentInstructions?: string;
  terms?: string;
  paymentMethod?: string;
  referenceNumber?: string;
  amountPaid?: number;
}

interface DocumentPreviewProps {
  data: PreviewDocumentData;
}

export const DocumentPreview: React.FC<DocumentPreviewProps> = ({ data }) => {
  const totals = calculateDocumentTotals(
    data.items,
    data.taxRate,
    data.discountType,
    data.discountValue
  );

  const headingTitle =
    data.kind === 'quotation' ? 'QUOTATION' : data.kind === 'receipt' ? 'RECEIPT' : 'INVOICE';

  const billLabel =
    data.kind === 'quotation'
      ? 'Prepared For'
      : data.kind === 'receipt'
      ? 'Received From'
      : 'Bill To';

  const businessName = data.business.name.trim() || 'Your Business Name';
  const clientName = data.client.name.trim() || data.client.company.trim() || 'Client Name';

  const variant = normalizeTemplate(data.template);
  const accentColor = data.accentColor || '#2563EB';

  const isSimple = variant === 'simple';
  const isModern = variant === 'modern';
  const isProfessional = variant === 'professional';
  const isClassic = variant === 'classic';
  const isExecutive = variant === 'executive';

  const balanceDue =
    data.kind === 'receipt' && typeof data.amountPaid === 'number'
      ? Math.max(0, totals.total - data.amountPaid)
      : null;

  return (
    <div className="print-sheet-wrapper rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div
        className={`print-sheet relative mx-auto overflow-hidden bg-white text-slate-900 ${
          isClassic ? 'border-2 border-slate-800 p-6 sm:p-8' : ''
        } ${isExecutive ? 'pl-5 sm:pl-6' : ''}`}
        style={{ maxWidth: '210mm', minHeight: '260mm' }}
      >
        {/* Executive Left Accent Stripe */}
        {isExecutive && (
          <div
            className="absolute inset-y-0 left-0 w-2"
            style={{ backgroundColor: accentColor }}
          />
        )}

        {/* Modern Top Accent Bar */}
        {isModern && (
          <div
            className="mb-6 h-1.5 w-full rounded-full"
            style={{ backgroundColor: accentColor }}
          />
        )}

        {/* Header */}
        {isProfessional ? (
          <div className="-mx-4 -mt-4 mb-6 bg-slate-900 px-6 py-6 text-white sm:-mx-6 sm:-mt-6 sm:px-8 print:mx-0 print:mt-0">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
              <div className="flex items-start gap-4">
                {data.business.logo && (
                  <img
                    src={data.business.logo}
                    alt={`${businessName} logo`}
                    className="h-14 w-auto max-w-[140px] rounded bg-white/95 object-contain p-1"
                  />
                )}
                <div>
                  <h2 className="font-display text-xl font-bold text-white">{businessName}</h2>
                  <div className="mt-1.5 space-y-0.5 text-xs leading-relaxed text-slate-300">
                    {data.business.address && (
                      <p className="whitespace-pre-line">{data.business.address}</p>
                    )}
                    {data.business.email && <p>{data.business.email}</p>}
                    {data.business.phone && <p>{data.business.phone}</p>}
                    {data.business.website && <p>{data.business.website}</p>}
                    {data.business.taxId && <p>Tax ID: {data.business.taxId}</p>}
                  </div>
                </div>
              </div>

              <div className="sm:text-right">
                <h1 className="font-display text-2xl font-extrabold tracking-tight text-white">
                  {headingTitle}
                </h1>
                <p className="mt-1 font-mono text-sm font-semibold text-slate-200 tabular-nums">
                  {data.documentNumber || '—'}
                </p>
                {data.statusLabel && (
                  <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Status: {data.statusLabel}
                  </p>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div
            className={`flex flex-col justify-between gap-6 sm:flex-row sm:items-start ${
              isClassic
                ? 'border-b-2 border-slate-800 pb-5'
                : isSimple
                ? 'border-b border-slate-200 pb-6'
                : 'pb-6'
            }`}
          >
            <div className="flex items-start gap-4">
              {data.business.logo && (
                <img
                  src={data.business.logo}
                  alt={`${businessName} logo`}
                  className="h-14 w-auto max-w-[140px] object-contain"
                />
              )}
              <div>
                <h2
                  className={`font-display text-xl font-bold text-slate-900 ${
                    isClassic ? 'tracking-tight' : ''
                  }`}
                >
                  {businessName}
                </h2>
                <div className="mt-1.5 space-y-0.5 text-xs leading-relaxed text-slate-600">
                  {data.business.address && (
                    <p className="whitespace-pre-line">{data.business.address}</p>
                  )}
                  {data.business.email && <p>{data.business.email}</p>}
                  {data.business.phone && <p>{data.business.phone}</p>}
                  {data.business.website && <p>{data.business.website}</p>}
                  {data.business.taxId && <p>Tax ID: {data.business.taxId}</p>}
                </div>
              </div>
            </div>

            <div className="sm:text-right">
              <h1
                className="font-display text-2xl font-extrabold tracking-tight"
                style={{
                  color: isModern || isExecutive ? accentColor : '#0F172A',
                }}
              >
                {headingTitle}
              </h1>
              <p className="mt-1 font-mono text-sm font-semibold text-slate-800 tabular-nums">
                {data.documentNumber || '—'}
              </p>
              {data.statusLabel && (
                <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Status: {data.statusLabel}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Client & Metadata Grid */}
        <div
          className={`mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 ${
            isModern
              ? 'rounded-xl bg-slate-50 p-5'
              : isExecutive
              ? 'border-y border-slate-200 py-4'
              : 'py-2'
          }`}
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {billLabel}
            </p>
            <p className="mt-1.5 text-sm font-bold text-slate-900">{clientName}</p>
            {data.client.company && data.client.name && (
              <p className="text-xs font-medium text-slate-700">{data.client.company}</p>
            )}
            <div className="mt-1 space-y-0.5 text-xs leading-relaxed text-slate-600">
              {data.client.address && <p className="whitespace-pre-line">{data.client.address}</p>}
              {data.client.email && <p>{data.client.email}</p>}
              {data.client.phone && <p>{data.client.phone}</p>}
            </div>
          </div>

          <div className="space-y-2 sm:text-right">
            <div className="flex justify-between gap-4 text-xs sm:justify-end">
              <span className="text-slate-500">{data.primaryDateLabel}:</span>
              <span className="font-mono font-medium text-slate-900 tabular-nums">
                {formatDisplayDate(data.primaryDate)}
              </span>
            </div>
            {data.secondaryDateLabel && data.secondaryDate && (
              <div className="flex justify-between gap-4 text-xs sm:justify-end">
                <span className="text-slate-500">{data.secondaryDateLabel}:</span>
                <span className="font-mono font-medium text-slate-900 tabular-nums">
                  {formatDisplayDate(data.secondaryDate)}
                </span>
              </div>
            )}
            {data.paymentMethod && (
              <div className="flex justify-between gap-4 text-xs sm:justify-end">
                <span className="text-slate-500">Payment Method:</span>
                <span className="font-medium text-slate-900">{data.paymentMethod}</span>
              </div>
            )}
            {data.referenceNumber && (
              <div className="flex justify-between gap-4 text-xs sm:justify-end">
                <span className="text-slate-500">Reference:</span>
                <span className="font-mono font-medium text-slate-900">{data.referenceNumber}</span>
              </div>
            )}
            <div className="flex justify-between gap-4 text-xs sm:justify-end">
              <span className="text-slate-500">Currency:</span>
              <span className="font-mono font-medium text-slate-900">{data.currency}</span>
            </div>
          </div>
        </div>

        {/* Line Items Table */}
        <div className="mt-8 overflow-x-auto">
          <table className="print-table w-full border-collapse text-left">
            <thead>
              <tr
                className={
                  isModern || isExecutive
                    ? 'text-white'
                    : isProfessional || isClassic
                    ? 'bg-slate-900 text-white'
                    : 'border-b-2 border-slate-900 text-slate-900'
                }
                style={isModern || isExecutive ? { backgroundColor: accentColor } : undefined}
              >
                <th className="px-3 py-2.5 text-xs font-semibold">Description</th>
                <th className="w-20 px-3 py-2.5 text-right text-xs font-semibold">Qty</th>
                <th className="w-28 px-3 py-2.5 text-right text-xs font-semibold">Unit Price</th>
                <th className="w-32 px-3 py-2.5 text-right text-xs font-semibold">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs">
              {data.items.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-3 py-6 text-center text-slate-400">
                    No line items added
                  </td>
                </tr>
              ) : (
                data.items.map((item, idx) => {
                  const lineTotal = calculateLineTotal(item);
                  return (
                    <tr
                      key={item.id}
                      className={(isModern || isExecutive) && idx % 2 === 1 ? 'bg-slate-50/70' : ''}
                    >
                      <td className="px-3 py-3 align-top text-slate-800">
                        {item.description.trim() || 'Item description'}
                      </td>
                      <td className="px-3 py-3 text-right align-top font-mono text-slate-700 tabular-nums">
                        {item.quantity}
                      </td>
                      <td className="px-3 py-3 text-right align-top font-mono text-slate-700 tabular-nums">
                        {formatMoney(item.unitPrice, data.currency)}
                      </td>
                      <td className="px-3 py-3 text-right align-top font-mono font-semibold text-slate-900 tabular-nums">
                        {formatMoney(lineTotal, data.currency)}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Totals Summary */}
        <div className="print-avoid-break mt-6 flex justify-end">
          <div
            className={`w-full max-w-xs space-y-2 text-xs ${
              isExecutive ? 'rounded-lg bg-slate-50 p-4' : ''
            }`}
          >
            <div className="flex items-center justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-mono font-medium text-slate-900 tabular-nums">
                {formatMoney(totals.subtotal, data.currency)}
              </span>
            </div>

            {totals.discountAmount > 0 && (
              <div className="flex items-center justify-between text-slate-600">
                <span>
                  Discount{' '}
                  {data.discountType === 'percentage' ? `(${data.discountValue}%)` : '(Fixed)'}
                </span>
                <span className="font-mono font-medium text-emerald-700 tabular-nums">
                  -{formatMoney(totals.discountAmount, data.currency)}
                </span>
              </div>
            )}

            {data.taxRate > 0 && (
              <div className="flex items-center justify-between text-slate-600">
                <span>Tax ({data.taxRate}%)</span>
                <span className="font-mono font-medium text-slate-900 tabular-nums">
                  {formatMoney(totals.taxAmount, data.currency)}
                </span>
              </div>
            )}

            <div
              className="flex items-center justify-between border-t pt-3 text-sm font-bold"
              style={{
                borderColor: isModern || isExecutive ? accentColor : '#0F172A',
                color: isModern || isExecutive ? accentColor : '#0F172A',
              }}
            >
              <span>Total</span>
              <span className="font-mono text-base tabular-nums">
                {formatMoney(totals.total, data.currency)}
              </span>
            </div>

            {data.kind === 'receipt' && typeof data.amountPaid === 'number' && (
              <>
                <div className="flex items-center justify-between pt-1 font-semibold text-emerald-700">
                  <span>Amount Paid</span>
                  <span className="font-mono tabular-nums">
                    {formatMoney(data.amountPaid, data.currency)}
                  </span>
                </div>
                {balanceDue !== null && (
                  <div className="flex items-center justify-between text-slate-600">
                    <span>Balance Remaining</span>
                    <span className="font-mono font-medium tabular-nums">
                      {formatMoney(balanceDue, data.currency)}
                    </span>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Notes, Payment Instructions & Terms */}
        {(data.notes || data.paymentInstructions || data.terms) && (
          <div className="print-avoid-break mt-10 space-y-4 border-t border-slate-200 pt-6 text-xs text-slate-600">
            {data.paymentInstructions && (
              <div>
                <p className="font-semibold text-slate-800">Payment Instructions</p>
                <p className="mt-1 whitespace-pre-line leading-relaxed">
                  {data.paymentInstructions}
                </p>
              </div>
            )}
            {data.notes && (
              <div>
                <p className="font-semibold text-slate-800">Notes</p>
                <p className="mt-1 whitespace-pre-line leading-relaxed">{data.notes}</p>
              </div>
            )}
            {data.terms && (
              <div>
                <p className="font-semibold text-slate-800">Terms & Conditions</p>
                <p className="mt-1 whitespace-pre-line leading-relaxed">{data.terms}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
