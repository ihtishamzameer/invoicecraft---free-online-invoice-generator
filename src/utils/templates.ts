import { InvoiceTemplate } from '../types/invoice';

export interface TemplateMeta {
  id: Exclude<InvoiceTemplate, 'minimal'>;
  label: string;
  summary: string;
}

export const TEMPLATE_VARIANTS: TemplateMeta[] = [
  {
    id: 'simple',
    label: 'Simple',
    summary: 'Clean monochrome & whitespace',
  },
  {
    id: 'modern',
    label: 'Modern',
    summary: 'Accent bar & tinted summary',
  },
  {
    id: 'professional',
    label: 'Professional',
    summary: 'Executive banner & crisp rules',
  },
  {
    id: 'classic',
    label: 'Classic',
    summary: 'Framed border & formal ledger',
  },
  {
    id: 'executive',
    label: 'Executive',
    summary: 'Left accent band & split meta',
  },
];

export const ACCENT_COLORS = [
  { id: '#2563EB', label: 'Cobalt Blue' },
  { id: '#0F172A', label: 'Slate Charcoal' },
  { id: '#059669', label: 'Emerald Green' },
  { id: '#4F46E5', label: 'Indigo' },
  { id: '#B91C1C', label: 'Crimson' },
];

export function normalizeTemplate(template?: InvoiceTemplate): Exclude<InvoiceTemplate, 'minimal'> {
  if (!template || template === 'minimal') return 'simple';
  return template;
}
