import { getCurrencyOption } from './currencies';

export function formatMoney(amount: number, currencyCode = 'USD'): string {
  const option = getCurrencyOption(currencyCode);
  const safe = Number.isFinite(amount) ? amount : 0;

  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: option.code,
      minimumFractionDigits: option.decimals,
      maximumFractionDigits: option.decimals,
    }).format(safe);
  } catch {
    return `${option.symbol}${safe.toFixed(option.decimals)}`;
  }
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return '—';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsed);
}

export function isValidEmail(email: string): boolean {
  if (!email.trim()) return true; // optional field
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidUrl(url: string): boolean {
  if (!url.trim()) return true; // optional field
  try {
    const normalized = url.startsWith('http://') || url.startsWith('https://') ? url : `https://${url}`;
    new URL(normalized);
    return true;
  } catch {
    return false;
  }
}
