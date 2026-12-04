import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { AdSlot } from '../components/common/AdSlot';
import { useAppStore } from '../context/AppContext';
import { useSeo } from '../hooks/useSeo';
import { Link } from '../router/Router';
import { clampNumber, roundCurrency } from '../utils/calculations';
import { CURRENCIES } from '../utils/currencies';
import { formatMoney } from '../utils/formatters';

export const DiscountCalculatorPage: React.FC = () => {
  const { settings, notify } = useAppStore();
  const [originalPrice, setOriginalPrice] = useState<number>(250);
  const [discountMode, setDiscountMode] = useState<'percentage' | 'fixed'>('percentage');
  const [primaryDiscount, setPrimaryDiscount] = useState<number>(20);
  const [extraDiscount, setExtraDiscount] = useState<number>(0);
  const [taxRate, setTaxRate] = useState<number>(0);
  const [currency, setCurrency] = useState<string>(settings.defaultCurrency || 'USD');
  const [copied, setCopied] = useState<boolean>(false);

  useSeo({
    title: 'Free Discount Calculator – Percentage, Stacked & Tax Savings | InvoiceGenTool',
    description:
      'Calculate sale prices, stacked percentage discounts, fixed markdowns, total savings, and post-discount sales tax instantly with InvoiceGenTool.',
    keywords:
      'discount calculator, percentage off calculator, stacked discount calculator, sale price calculator, price markdown calculator',
    breadcrumbLabel: 'Discount Calculator',
    path: '/discount-calculator',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'InvoiceGenTool Discount Calculator',
      url: 'https://invoicegentool.netlify.app/discount-calculator',
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'All',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
  });

  const calc = useMemo(() => {
    const price = clampNumber(originalPrice, 0);
    let afterFirst = price;

    if (discountMode === 'percentage') {
      const pct1 = clampNumber(primaryDiscount, 0, 100);
      afterFirst = roundCurrency(price * (1 - pct1 / 100));
    } else {
      const fixed = Math.min(price, clampNumber(primaryDiscount, 0));
      afterFirst = roundCurrency(price - fixed);
    }

    const extraPct = clampNumber(extraDiscount, 0, 100);
    const discountedPrice = roundCurrency(afterFirst * (1 - extraPct / 100));
    const totalSavings = roundCurrency(price - discountedPrice);
    const effectivePercent = price > 0 ? roundCurrency((totalSavings / price) * 100) : 0;

    const safeTax = clampNumber(taxRate, 0, 100);
    const taxAmount = roundCurrency((discountedPrice * safeTax) / 100);
    const finalTotal = roundCurrency(discountedPrice + taxAmount);

    return {
      price,
      discountedPrice,
      totalSavings,
      effectivePercent,
      taxAmount,
      finalTotal,
    };
  }, [originalPrice, discountMode, primaryDiscount, extraDiscount, taxRate]);

  const handleCopy = async () => {
    const text = [
      `Original Price: ${formatMoney(calc.price, currency)}`,
      `Total Savings: ${formatMoney(calc.totalSavings, currency)} (${calc.effectivePercent}%)`,
      `Price After Discount: ${formatMoney(calc.discountedPrice, currency)}`,
      ...(taxRate > 0 ? [`Tax (${taxRate}%): ${formatMoney(calc.taxAmount, currency)}`] : []),
      `Final Price: ${formatMoney(calc.finalTotal, currency)}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      notify('Discount summary copied to clipboard.');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      notify('Unable to copy in this browser.', 'error');
    }
  };

  const inputClass =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100';

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          Discount & Savings Calculator
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Compute single or stacked discounts, fixed price reductions, effective percentage saved, and optional tax.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <section className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 md:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="disc-original"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Original Price
              </label>
              <input
                id="disc-original"
                type="number"
                min={0}
                step="any"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(clampNumber(Number(e.target.value), 0))}
                className={`${inputClass} font-mono tabular-nums`}
              />
            </div>

            <div>
              <label
                htmlFor="disc-currency"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Currency
              </label>
              <select
                id="disc-currency"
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
            <span className="mb-2 block text-xs font-medium text-slate-700 dark:text-slate-300">
              Primary Discount Type
            </span>
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setDiscountMode('percentage')}
                className={`rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                  discountMode === 'percentage'
                    ? 'bg-white text-blue-700 shadow-xs dark:bg-slate-700 dark:text-blue-300'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Percentage (%)
              </button>
              <button
                type="button"
                onClick={() => setDiscountMode('fixed')}
                className={`rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                  discountMode === 'fixed'
                    ? 'bg-white text-blue-700 shadow-xs dark:bg-slate-700 dark:text-blue-300'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Fixed Amount
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="disc-primary"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                {discountMode === 'percentage' ? 'Discount (%)' : 'Discount Amount'}
              </label>
              <input
                id="disc-primary"
                type="number"
                min={0}
                max={discountMode === 'percentage' ? 100 : undefined}
                step="any"
                value={primaryDiscount}
                onChange={(e) => {
                  const max = discountMode === 'percentage' ? 100 : Number.MAX_SAFE_INTEGER;
                  setPrimaryDiscount(clampNumber(Number(e.target.value), 0, max));
                }}
                className={`${inputClass} font-mono tabular-nums`}
              />
            </div>

            <div>
              <label
                htmlFor="disc-extra"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Additional Stacked Discount (%)
              </label>
              <input
                id="disc-extra"
                type="number"
                min={0}
                max={100}
                step="any"
                value={extraDiscount}
                onChange={(e) => setExtraDiscount(clampNumber(Number(e.target.value), 0, 100))}
                className={`${inputClass} font-mono tabular-nums`}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="disc-tax"
              className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Sales Tax After Discount (%) — Optional
            </label>
            <input
              id="disc-tax"
              type="number"
              min={0}
              max={100}
              step="any"
              value={taxRate}
              onChange={(e) => setTaxRate(clampNumber(Number(e.target.value), 0, 100))}
              className={`${inputClass} font-mono tabular-nums`}
            />
          </div>
        </section>

        <section className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 md:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Price & Savings Summary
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
                <span className="text-slate-600 dark:text-slate-400">Original Price</span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-white">
                  {formatMoney(calc.price, currency)}
                </span>
              </div>

              <div className="flex items-center justify-between pt-3">
                <span className="text-slate-600 dark:text-slate-400">
                  You Save ({calc.effectivePercent}%)
                </span>
                <span className="font-mono font-semibold text-emerald-600 tabular-nums dark:text-emerald-400">
                  -{formatMoney(calc.totalSavings, currency)}
                </span>
              </div>

              <div className="flex items-center justify-between pt-3">
                <span className="text-slate-600 dark:text-slate-400">Discounted Subtotal</span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-white">
                  {formatMoney(calc.discountedPrice, currency)}
                </span>
              </div>

              {taxRate > 0 && (
                <div className="flex items-center justify-between pt-3">
                  <span className="text-slate-600 dark:text-slate-400">Tax ({taxRate}%)</span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-white">
                    {formatMoney(calc.taxAmount, currency)}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between pt-4 text-base font-bold">
                <span className="text-slate-900 dark:text-white">Final Price</span>
                <span className="font-mono text-xl text-blue-600 tabular-nums dark:text-blue-400">
                  {formatMoney(calc.finalTotal, currency)}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              <span>Apply discounts directly in the Invoice Generator</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          How Stacked Discounts &amp; Post-Discount Tax Are Calculated
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          When applying two sequential discounts (such as a 20% seasonal reduction plus an extra 10%
          client loyalty discount), the second percentage applies to the already-reduced price rather
          than the original figure—producing a 28% effective discount instead of 30%. Tax is then
          applied to the discounted subtotal. For step-by-step billing examples, read{' '}
          <Link
            to="/resources/how-to-calculate-invoice-totals"
            className="font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            How to Calculate Invoice Totals
          </Link>
          .
        </p>
      </section>

      <AdSlot slotName="discount-calculator-bottom" />
    </div>
  );
};
