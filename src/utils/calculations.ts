import { DiscountType, InvoiceCalculations, InvoiceDocument, InvoiceStatus, LineItem } from '../types/invoice';

export function clampNumber(value: number, min = 0, max = Number.MAX_SAFE_INTEGER): number {
  if (!Number.isFinite(value) || Number.isNaN(value)) {
    return min;
  }
  return Math.min(Math.max(value, min), max);
}

export function roundCurrency(amount: number): number {
  return Math.round((amount + Number.EPSILON) * 100) / 100;
}

export function calculateLineTotal(item: Pick<LineItem, 'quantity' | 'unitPrice'>): number {
  const qty = clampNumber(item.quantity, 0);
  const price = clampNumber(item.unitPrice, 0);
  return roundCurrency(qty * price);
}

export function calculateDocumentTotals(
  items: LineItem[],
  taxRate: number,
  discountType: DiscountType,
  discountValue: number
): InvoiceCalculations {
  const subtotal = roundCurrency(
    items.reduce((sum, item) => sum + calculateLineTotal(item), 0)
  );

  const safeDiscountVal = clampNumber(discountValue, 0);
  let discountAmount = 0;

  if (discountType === 'percentage') {
    const pct = clampNumber(safeDiscountVal, 0, 100);
    discountAmount = roundCurrency((subtotal * pct) / 100);
  } else {
    discountAmount = roundCurrency(Math.min(safeDiscountVal, subtotal));
  }

  const taxableAmount = roundCurrency(Math.max(0, subtotal - discountAmount));
  const safeTaxRate = clampNumber(taxRate, 0, 100);
  const taxAmount = roundCurrency((taxableAmount * safeTaxRate) / 100);
  const total = roundCurrency(taxableAmount + taxAmount);

  return {
    subtotal,
    discountAmount,
    taxableAmount,
    taxAmount,
    total,
  };
}

export function resolveEffectiveStatus(invoice: Pick<InvoiceDocument, 'status' | 'dueDate'>): InvoiceStatus {
  if (invoice.status === 'paid') {
    return 'paid';
  }
  if (invoice.dueDate) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(`${invoice.dueDate}T00:00:00`);
    if (!Number.isNaN(due.getTime()) && due < today) {
      return 'overdue';
    }
  }
  return invoice.status;
}

export function formatInvoiceNumber(format: string, sequence: number): string {
  const now = new Date();
  const year = String(now.getFullYear());
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const padded4 = String(sequence).padStart(4, '0');
  const padded3 = String(sequence).padStart(3, '0');

  let result = format || 'INV-{YYYY}-{NNNN}';
  result = result.replace(/\{YYYY\}/g, year);
  result = result.replace(/\{MM\}/g, month);
  result = result.replace(/\{NNNN\}/g, padded4);
  result = result.replace(/\{NNN\}/g, padded3);
  result = result.replace(/\{N\}/g, String(sequence));

  if (result === format && !format.includes('{')) {
    return `${format}${padded4}`;
  }
  return result;
}

export function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysISO(baseDateISO: string, days: number): string {
  const date = baseDateISO ? new Date(`${baseDateISO}T00:00:00`) : new Date();
  if (Number.isNaN(date.getTime())) {
    return getTodayISO();
  }
  date.setDate(date.getDate() + days);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
