import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  AppSettings,
  InvoiceDocument,
  InvoiceStatus,
  QuotationDocument,
  ReceiptDocument,
  ThemePreference,
} from '../types/invoice';
import { addDaysISO, createId, formatInvoiceNumber, getTodayISO } from '../utils/calculations';

export const DEFAULT_SETTINGS: AppSettings = {
  defaultBusiness: {
    name: '',
    logo: '',
    email: '',
    phone: '',
    address: '',
    website: '',
    taxId: '',
  },
  defaultCurrency: 'USD',
  defaultTaxRate: 0,
  invoiceNumberFormat: 'INV-{YYYY}-{NNNN}',
  nextInvoiceSequence: 1,
  defaultTemplate: 'modern',
  defaultAccentColor: '#2563EB',
  theme: 'light',
  defaultPaymentInstructions: 'Please remit payment by the due date via bank transfer or your preferred payment method.',
  defaultTerms: 'Payment is due within 14 days of invoice issue. Thank you for your business.',
};

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  text: string;
}

interface AppContextValue {
  invoices: InvoiceDocument[];
  quotations: QuotationDocument[];
  receipts: ReceiptDocument[];
  settings: AppSettings;
  editingInvoiceId: string | null;
  setEditingInvoiceId: (id: string | null) => void;
  updateSettings: (next: AppSettings | ((prev: AppSettings) => AppSettings)) => void;
  setTheme: (theme: ThemePreference) => void;
  resolvedTheme: 'light' | 'dark';
  createDraftInvoice: (overrides?: Partial<InvoiceDocument>) => InvoiceDocument;
  saveInvoice: (invoice: InvoiceDocument, incrementSequenceIfNew?: boolean) => InvoiceDocument;
  duplicateInvoice: (id: string) => InvoiceDocument | null;
  deleteInvoice: (id: string) => void;
  updateInvoiceStatus: (id: string, status: InvoiceStatus) => void;
  saveQuotation: (quote: QuotationDocument) => QuotationDocument;
  deleteQuotation: (id: string) => void;
  convertQuotationToInvoice: (quote: QuotationDocument) => InvoiceDocument;
  saveReceipt: (receipt: ReceiptDocument) => ReceiptDocument;
  deleteReceipt: (id: string) => void;
  toasts: ToastMessage[];
  notify: (text: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [invoices, setInvoices] = useLocalStorage<InvoiceDocument[]>('invoicecraft_invoices', []);
  const [quotations, setQuotations] = useLocalStorage<QuotationDocument[]>('invoicecraft_quotations', []);
  const [receipts, setReceipts] = useLocalStorage<ReceiptDocument[]>('invoicecraft_receipts', []);
  const [settings, setSettings] = useLocalStorage<AppSettings>('invoicecraft_settings', DEFAULT_SETTINGS);
  const [editingInvoiceId, setEditingInvoiceId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [systemDark, setSystemDark] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false
  );

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const resolvedTheme: 'light' | 'dark' = useMemo(() => {
    if (settings.theme === 'system') return systemDark ? 'dark' : 'light';
    return settings.theme === 'dark' ? 'dark' : 'light';
  }, [settings.theme, systemDark]);

  useEffect(() => {
    const root = document.documentElement;
    if (resolvedTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [resolvedTheme]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (text: string, type: ToastMessage['type'] = 'success') => {
      const id = createId();
      setToasts((prev) => [...prev, { id, type, text }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  const setTheme = useCallback(
    (theme: ThemePreference) => {
      setSettings((prev) => ({ ...prev, theme }));
    },
    [setSettings]
  );

  const generateUniqueInvoiceNumber = useCallback(
    (seqStart: number, existingInvoices: InvoiceDocument[]): { number: string; nextSeq: number } => {
      let seq = Math.max(1, seqStart);
      const existingNumbers = new Set(existingInvoices.map((inv) => inv.invoiceNumber));
      let candidate = formatInvoiceNumber(settings.invoiceNumberFormat, seq);
      while (existingNumbers.has(candidate)) {
        seq += 1;
        candidate = formatInvoiceNumber(settings.invoiceNumberFormat, seq);
      }
      return { number: candidate, nextSeq: seq + 1 };
    },
    [settings.invoiceNumberFormat]
  );

  const createDraftInvoice = useCallback(
    (overrides?: Partial<InvoiceDocument>): InvoiceDocument => {
      const issueDate = getTodayISO();
      const dueDate = addDaysISO(issueDate, 14);
      const { number } = generateUniqueInvoiceNumber(settings.nextInvoiceSequence, invoices);
      const nowISO = new Date().toISOString();

      return {
        id: createId(),
        invoiceNumber: number,
        issueDate,
        dueDate,
        status: 'unpaid',
        currency: settings.defaultCurrency || 'USD',
        template: settings.defaultTemplate || 'modern',
        accentColor: settings.defaultAccentColor || '#2563EB',
        business: { ...settings.defaultBusiness },
        client: {
          name: '',
          company: '',
          email: '',
          phone: '',
          address: '',
        },
        items: [
          {
            id: createId(),
            description: '',
            quantity: 1,
            unitPrice: 0,
          },
        ],
        taxRate: settings.defaultTaxRate ?? 0,
        discountType: 'percentage',
        discountValue: 0,
        notes: '',
        paymentInstructions: settings.defaultPaymentInstructions,
        terms: settings.defaultTerms,
        createdAt: nowISO,
        updatedAt: nowISO,
        ...overrides,
      };
    },
    [generateUniqueInvoiceNumber, invoices, settings]
  );

  const saveInvoice = useCallback(
    (invoice: InvoiceDocument, incrementSequenceIfNew = true): InvoiceDocument => {
      const nowISO = new Date().toISOString();
      const exists = invoices.some((inv) => inv.id === invoice.id);
      const saved: InvoiceDocument = {
        ...invoice,
        createdAt: exists ? invoice.createdAt : nowISO,
        updatedAt: nowISO,
      };

      setInvoices((prev) => {
        if (prev.some((inv) => inv.id === saved.id)) {
          return prev.map((inv) => (inv.id === saved.id ? saved : inv));
        }
        return [saved, ...prev];
      });

      if (!exists && incrementSequenceIfNew) {
        setSettings((prev) => ({
          ...prev,
          nextInvoiceSequence: prev.nextInvoiceSequence + 1,
        }));
      }

      return saved;
    },
    [invoices, setInvoices, setSettings]
  );

  const duplicateInvoice = useCallback(
    (id: string): InvoiceDocument | null => {
      const source = invoices.find((inv) => inv.id === id);
      if (!source) return null;

      const { number, nextSeq } = generateUniqueInvoiceNumber(settings.nextInvoiceSequence, invoices);
      const issueDate = getTodayISO();
      const dueDate = addDaysISO(issueDate, 14);
      const nowISO = new Date().toISOString();

      const copy: InvoiceDocument = {
        ...source,
        id: createId(),
        invoiceNumber: number,
        issueDate,
        dueDate,
        status: 'unpaid',
        items: source.items.map((item) => ({ ...item, id: createId() })),
        createdAt: nowISO,
        updatedAt: nowISO,
      };

      setInvoices((prev) => [copy, ...prev]);
      setSettings((prev) => ({ ...prev, nextInvoiceSequence: nextSeq }));
      return copy;
    },
    [generateUniqueInvoiceNumber, invoices, setInvoices, setSettings, settings.nextInvoiceSequence]
  );

  const deleteInvoice = useCallback(
    (id: string) => {
      setInvoices((prev) => prev.filter((inv) => inv.id !== id));
      if (editingInvoiceId === id) {
        setEditingInvoiceId(null);
      }
    },
    [editingInvoiceId, setInvoices]
  );

  const updateInvoiceStatus = useCallback(
    (id: string, status: InvoiceStatus) => {
      const nowISO = new Date().toISOString();
      setInvoices((prev) =>
        prev.map((inv) => (inv.id === id ? { ...inv, status, updatedAt: nowISO } : inv))
      );
    },
    [setInvoices]
  );

  const saveQuotation = useCallback(
    (quote: QuotationDocument): QuotationDocument => {
      const nowISO = new Date().toISOString();
      const exists = quotations.some((q) => q.id === quote.id);
      const saved: QuotationDocument = {
        ...quote,
        createdAt: exists ? quote.createdAt : nowISO,
        updatedAt: nowISO,
      };
      setQuotations((prev) =>
        prev.some((q) => q.id === saved.id)
          ? prev.map((q) => (q.id === saved.id ? saved : q))
          : [saved, ...prev]
      );
      return saved;
    },
    [quotations, setQuotations]
  );

  const deleteQuotation = useCallback(
    (id: string) => {
      setQuotations((prev) => prev.filter((q) => q.id !== id));
    },
    [setQuotations]
  );

  const convertQuotationToInvoice = useCallback(
    (quote: QuotationDocument): InvoiceDocument => {
      const { number, nextSeq } = generateUniqueInvoiceNumber(settings.nextInvoiceSequence, invoices);
      const issueDate = getTodayISO();
      const dueDate = addDaysISO(issueDate, 14);
      const nowISO = new Date().toISOString();

      const converted: InvoiceDocument = {
        id: createId(),
        invoiceNumber: number,
        issueDate,
        dueDate,
        status: 'unpaid',
        currency: quote.currency,
        template: quote.template,
        accentColor: quote.accentColor || settings.defaultAccentColor || '#2563EB',
        business: { ...quote.business },
        client: { ...quote.client },
        items: quote.items.map((item) => ({ ...item, id: createId() })),
        taxRate: quote.taxRate,
        discountType: quote.discountType,
        discountValue: quote.discountValue,
        notes: quote.notes,
        paymentInstructions: settings.defaultPaymentInstructions,
        terms: quote.terms || settings.defaultTerms,
        createdAt: nowISO,
        updatedAt: nowISO,
      };

      setInvoices((prev) => [converted, ...prev]);
      setSettings((prev) => ({ ...prev, nextInvoiceSequence: nextSeq }));
      setEditingInvoiceId(converted.id);
      return converted;
    },
    [generateUniqueInvoiceNumber, invoices, setInvoices, setSettings, settings]
  );

  const saveReceipt = useCallback(
    (receipt: ReceiptDocument): ReceiptDocument => {
      const nowISO = new Date().toISOString();
      const exists = receipts.some((r) => r.id === receipt.id);
      const saved: ReceiptDocument = {
        ...receipt,
        createdAt: exists ? receipt.createdAt : nowISO,
        updatedAt: nowISO,
      };
      setReceipts((prev) =>
        prev.some((r) => r.id === saved.id)
          ? prev.map((r) => (r.id === saved.id ? saved : r))
          : [saved, ...prev]
      );
      return saved;
    },
    [receipts, setReceipts]
  );

  const deleteReceipt = useCallback(
    (id: string) => {
      setReceipts((prev) => prev.filter((r) => r.id !== id));
    },
    [setReceipts]
  );

  return (
    <AppContext.Provider
      value={{
        invoices,
        quotations,
        receipts,
        settings,
        editingInvoiceId,
        setEditingInvoiceId,
        updateSettings: setSettings,
        setTheme,
        resolvedTheme,
        createDraftInvoice,
        saveInvoice,
        duplicateInvoice,
        deleteInvoice,
        updateInvoiceStatus,
        saveQuotation,
        deleteQuotation,
        convertQuotationToInvoice,
        saveReceipt,
        deleteReceipt,
        toasts,
        notify,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useAppStore(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppStore must be used inside AppProvider');
  }
  return ctx;
}
