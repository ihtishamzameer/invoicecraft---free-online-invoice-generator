import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { AdSlot } from '../components/common/AdSlot';
import { useAppStore } from '../context/AppContext';
import { useSeo } from '../hooks/useSeo';
import { Link } from '../router/Router';
import { clampNumber, roundCurrency } from '../utils/calculations';
import { CURRENCIES } from '../utils/currencies';
import { formatMoney } from '../utils/formatters';

const PRESET_RATES = [5, 10, 12, 17, 18, 20, 28];

export const GstCalculatorPage: React.FC = () => {
  const { settings, notify } = useAppStore();
  const [amount, setAmount] = useState<number>(1000);
  const [gstRate, setGstRate] = useState<number>(18);
  const [mode, setMode] = useState<'exclusive' | 'inclusive'>('exclusive');
  const [currency, setCurrency] = useState<string>(settings.defaultCurrency || 'USD');
  const [splitCgstSgst, setSplitCgstSgst] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  useSeo({
    title: 'Free GST Calculator – Inclusive & Exclusive Tax Breakdown | InvoiceGenTool',
    description:
      'Calculate GST, VAT, or Sales Tax accurately online with InvoiceGenTool. Add tax to net prices or extract embedded GST from gross totals with CGST/SGST splits.',
    keywords:
      'gst calculator, reverse gst calculator, inclusive exclusive tax calculator, cgst sgst calculator, sales tax calculator online',
    breadcrumbLabel: 'GST Calculator',
    path: '/gst-calculator',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'InvoiceGenTool GST Calculator',
      url: 'https://invoicegentool.netlify.app/gst-calculator',
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'All',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
  });

  const result = useMemo(() => {
    const safeAmount = clampNumber(amount, 0);
    const safeRate = clampNumber(gstRate, 0, 100);

    if (mode === 'exclusive') {
      const gstAmount = roundCurrency((safeAmount * safeRate) / 100);
      const grossAmount = roundCurrency(safeAmount + gstAmount);
      return {
        netAmount: safeAmount,
        gstAmount,
        grossAmount,
        halfGst: roundCurrency(gstAmount / 2),
      };
    }

    const netAmount = roundCurrency(safeAmount / (1 + safeRate / 100));
    const gstAmount = roundCurrency(safeAmount - netAmount);
    return {
      netAmount,
      gstAmount,
      grossAmount: safeAmount,
      halfGst: roundCurrency(gstAmount / 2),
    };
  }, [amount, gstRate, mode]);

  const handleCopy = async () => {
    const lines = [
      `Mode: GST ${mode === 'exclusive' ? 'Exclusive' : 'Inclusive'} (${gstRate}%)`,
      `Net Amount: ${formatMoney(result.netAmount, currency)}`,
      `GST Amount: ${formatMoney(result.gstAmount, currency)}`,
      ...(splitCgstSgst
        ? [
            `CGST (${gstRate / 2}%): ${formatMoney(result.halfGst, currency)}`,
            `SGST (${gstRate / 2}%): ${formatMoney(result.halfGst, currency)}`,
          ]
        : []),
      `Total Amount: ${formatMoney(result.grossAmount, currency)}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      notify('GST breakdown copied to clipboard.');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      notify('Unable to access clipboard in this browser.', 'error');
    }
  };

  const inputClass =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100';

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          GST & Sales Tax Calculator
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Calculate GST-exclusive additions or extract embedded GST from gross prices with optional CGST/SGST splits.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        {/* Controls */}
        <section className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 md:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <span className="mb-2 block text-xs font-medium text-slate-700 dark:text-slate-300">
              Calculation Type
            </span>
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setMode('exclusive')}
                className={`rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                  mode === 'exclusive'
                    ? 'bg-white text-blue-700 shadow-xs dark:bg-slate-700 dark:text-blue-300'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Add GST (Exclusive)
              </button>
              <button
                type="button"
                onClick={() => setMode('inclusive')}
                className={`rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                  mode === 'inclusive'
                    ? 'bg-white text-blue-700 shadow-xs dark:bg-slate-700 dark:text-blue-300'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Remove GST (Inclusive)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="gst-amount"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                {mode === 'exclusive' ? 'Net Amount (Before Tax)' : 'Gross Amount (With Tax)'}
              </label>
              <input
                id="gst-amount"
                type="number"
                min={0}
                step="any"
                value={amount}
                onChange={(e) => setAmount(clampNumber(Number(e.target.value), 0))}
                className={`${inputClass} font-mono tabular-nums`}
              />
            </div>

            <div>
              <label
                htmlFor="gst-currency"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Currency
              </label>
              <select
                id="gst-currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className={inputClass}
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} ({c.symbol.trim()})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="gst-rate"
              className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              GST / Tax Rate (%)
            </label>
            <input
              id="gst-rate"
              type="number"
              min={0}
              max={100}
              step="any"
              value={gstRate}
              onChange={(e) => setGstRate(clampNumber(Number(e.target.value), 0, 100))}
              className={`${inputClass} font-mono tabular-nums`}
            />
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {PRESET_RATES.map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => setGstRate(rate)}
                  className={`rounded-md border px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
                    gstRate === rate
                      ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {rate}%
                </button>
              ))}
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={splitCgstSgst}
              onChange={(e) => setSplitCgstSgst(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            <span>Show 50/50 CGST & SGST breakdown</span>
          </label>
        </section>

        {/* Results */}
        <section className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 md:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Tax Breakdown
              </h2>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="space-y-3 divide-y divide-slate-100 text-sm dark:divide-slate-800">
              <div className="flex items-center justify-between pt-2">
                <span className="text-slate-600 dark:text-slate-400">Net Amount</span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-white">
                  {formatMoney(result.netAmount, currency)}
                </span>
              </div>

              <div className="flex items-center justify-between pt-3">
                <span className="text-slate-600 dark:text-slate-400">
                  Total GST ({gstRate}%)
                </span>
                <span className="font-mono font-semibold text-blue-600 tabular-nums dark:text-blue-400">
                  {formatMoney(result.gstAmount, currency)}
                </span>
              </div>

              {splitCgstSgst && (
                <div className="space-y-2 pt-3 text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center justify-between">
                    <span>CGST ({gstRate / 2}%)</span>
                    <span className="font-mono tabular-nums">
                      {formatMoney(result.halfGst, currency)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>SGST ({gstRate / 2}%)</span>
                    <span className="font-mono tabular-nums">
                      {formatMoney(result.halfGst, currency)}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-4 text-base font-bold">
                <span className="text-slate-900 dark:text-white">Gross Total</span>
                <span className="font-mono text-xl text-slate-900 tabular-nums dark:text-white">
                  {formatMoney(result.grossAmount, currency)}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
            <Link
              to="/gst-invoice-generator"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              <span>Create a GST Invoice with this rate</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          How GST Inclusive &amp; Exclusive Calculations Work
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-5 text-sm leading-relaxed text-slate-600 md:grid-cols-2 dark:text-slate-400">
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">
              Adding GST (Tax-Exclusive Price)
            </h3>
            <p className="mt-1">
              Multiply your net subtotal by the tax percentage to find the tax amount, then add it
              to the net amount. For example, $1,000 at 18% GST yields $180 tax and a $1,180 gross
              total.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">
              Extracting GST (Tax-Inclusive Price)
            </h3>
            <p className="mt-1">
              Divide the gross total by (1 + rate / 100) to find the original net value, then
              subtract that net value from the gross total. Learn more in our{' '}
              <Link
                to="/resources/how-to-calculate-invoice-totals"
                className="font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                invoice total calculation guide
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <AdSlot slotName="gst-calculator-bottom" />
    </div>
  );
};
