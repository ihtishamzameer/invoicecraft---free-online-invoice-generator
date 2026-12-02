export type InvoiceTemplate = 'simple' | 'modern' | 'professional' | 'classic' | 'executive' | 'minimal';

export type InvoiceStatus = 'paid' | 'unpaid' | 'overdue';

export type DiscountType = 'percentage' | 'fixed';

export type ThemePreference = 'light' | 'dark' | 'system';

export type DocumentKind = 'invoice' | 'quotation' | 'receipt';

export interface BusinessDetails {
  name: string;
  logo: string;
  email: string;
  phone: string;
  address: string;
  website: string;
  taxId?: string;
}

export interface ClientDetails {
  name: string;
  company: string;
  email: string;
  phone: string;
  address: string;
}

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface InvoiceCalculations {
  subtotal: number;
  discountAmount: number;
  taxableAmount: number;
  taxAmount: number;
  total: number;
}

export interface InvoiceDocument {
  id: string;
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  status: InvoiceStatus;
  currency: string;
  template: InvoiceTemplate;
  accentColor?: string;
  business: BusinessDetails;
  client: ClientDetails;
  items: LineItem[];
  taxRate: number;
  discountType: DiscountType;
  discountValue: number;
  notes: string;
  paymentInstructions: string;
  terms: string;
  createdAt: string;
  updatedAt: string;
}

export interface QuotationDocument {
  id: string;
  quoteNumber: string;
  issueDate: string;
  validUntil: string;
  status: 'draft' | 'sent' | 'accepted';
  currency: string;
  template: InvoiceTemplate;
  accentColor?: string;
  business: BusinessDetails;
  client: ClientDetails;
  items: LineItem[];
  taxRate: number;
  discountType: DiscountType;
  discountValue: number;
  notes: string;
  terms: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReceiptDocument {
  id: string;
  receiptNumber: string;
  paymentDate: string;
  paymentMethod: string;
  referenceNumber: string;
  currency: string;
  template: InvoiceTemplate;
  accentColor?: string;
  business: BusinessDetails;
  client: ClientDetails;
  items: LineItem[];
  taxRate: number;
  discountType: DiscountType;
  discountValue: number;
  amountPaid: number;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface AppSettings {
  defaultBusiness: BusinessDetails;
  defaultCurrency: string;
  defaultTaxRate: number;
  invoiceNumberFormat: string;
  nextInvoiceSequence: number;
  defaultTemplate: InvoiceTemplate;
  defaultAccentColor?: string;
  theme: ThemePreference;
  defaultPaymentInstructions: string;
  defaultTerms: string;
}

export interface CurrencyOption {
  code: string;
  name: string;
  symbol: string;
  decimals: number;
}
