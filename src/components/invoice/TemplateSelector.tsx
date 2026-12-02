import React from 'react';
import { InvoiceTemplate } from '../../types/invoice';
import { ACCENT_COLORS, normalizeTemplate, TEMPLATE_VARIANTS } from '../../utils/templates';

interface TemplateSelectorProps {
  template: InvoiceTemplate;
  accentColor?: string;
  onTemplateChange: (template: InvoiceTemplate) => void;
  onAccentChange?: (color: string) => void;
}

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({
  template,
  accentColor = '#2563EB',
  onTemplateChange,
  onAccentChange,
}) => {
  const active = normalizeTemplate(template);
  const supportsAccent = active === 'modern' || active === 'executive';

  return (
    <div className="no-print rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-xs font-semibold text-slate-900 dark:text-white">
            Invoice Design Variant
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Switch layouts anytime without losing your entered details.
          </p>
        </div>

        {onAccentChange && (
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Accent{!supportsAccent ? ' (Modern / Executive)' : ''}:
            </span>
            <div className="flex items-center gap-1.5">
              {ACCENT_COLORS.map((color) => {
                const isSelected = accentColor.toLowerCase() === color.id.toLowerCase();
                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => onAccentChange(color.id)}
                    title={color.label}
                    aria-label={`Select ${color.label} accent color`}
                    className={`h-5 w-5 rounded-full border transition-transform ${
                      isSelected
                        ? 'scale-110 border-slate-900 ring-2 ring-slate-900/20 dark:border-white dark:ring-white/30'
                        : 'border-slate-300 opacity-80 hover:opacity-100 dark:border-slate-700'
                    }`}
                    style={{ backgroundColor: color.id }}
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {TEMPLATE_VARIANTS.map((variant) => {
          const isSelected = active === variant.id;
          return (
            <button
              key={variant.id}
              type="button"
              onClick={() => onTemplateChange(variant.id)}
              className={`group flex flex-col items-start rounded-lg border p-2.5 text-left transition-colors ${
                isSelected
                  ? 'border-blue-600 bg-blue-50/70 dark:border-blue-500 dark:bg-blue-950/40'
                  : 'border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-slate-700'
              }`}
            >
              {/* Mini Wireframe Preview */}
              <div className="mb-2 h-11 w-full overflow-hidden rounded border border-slate-200 bg-white p-1.5 dark:border-slate-700">
                {variant.id === 'simple' && (
                  <div className="space-y-1.5">
                    <div className="flex justify-between border-b border-slate-200 pb-1">
                      <div className="h-1.5 w-6 rounded-xs bg-slate-800" />
                      <div className="h-1.5 w-4 rounded-xs bg-slate-400" />
                    </div>
                    <div className="h-1 w-full rounded-xs bg-slate-200" />
                    <div className="h-1 w-3/4 rounded-xs bg-slate-200" />
                  </div>
                )}
                {variant.id === 'modern' && (
                  <div className="space-y-1.5">
                    <div
                      className="h-1 w-full rounded-full"
                      style={{ backgroundColor: accentColor }}
                    />
                    <div className="flex justify-between">
                      <div className="h-1.5 w-6 rounded-xs bg-slate-800" />
                      <div
                        className="h-1.5 w-5 rounded-xs"
                        style={{ backgroundColor: accentColor }}
                      />
                    </div>
                    <div
                      className="h-2 w-full rounded-xs opacity-80"
                      style={{ backgroundColor: accentColor }}
                    />
                  </div>
                )}
                {variant.id === 'professional' && (
                  <div className="space-y-1.5">
                    <div className="-mx-1.5 -mt-1.5 flex items-center justify-between bg-slate-900 px-1.5 py-1.5">
                      <div className="h-1.5 w-6 rounded-xs bg-white" />
                      <div className="h-1.5 w-4 rounded-xs bg-slate-400" />
                    </div>
                    <div className="h-1 w-full rounded-xs bg-slate-300" />
                    <div className="h-1 w-2/3 rounded-xs bg-slate-200" />
                  </div>
                )}
                {variant.id === 'classic' && (
                  <div className="h-full border border-slate-800 p-1">
                    <div className="flex justify-between border-b border-slate-400 pb-0.5">
                      <div className="h-1 w-5 bg-slate-800" />
                      <div className="h-1 w-4 bg-slate-800" />
                    </div>
                    <div className="mt-1.5 h-1 w-full bg-slate-300" />
                    <div className="mt-1 h-1 w-4/5 bg-slate-200" />
                  </div>
                )}
                {variant.id === 'executive' && (
                  <div className="relative h-full pl-1.5">
                    <div
                      className="absolute inset-y-0 left-0 w-1"
                      style={{ backgroundColor: accentColor }}
                    />
                    <div className="flex justify-between pb-1">
                      <div className="h-1.5 w-6 rounded-xs bg-slate-800" />
                      <div
                        className="h-1.5 w-4 rounded-xs"
                        style={{ backgroundColor: accentColor }}
                      />
                    </div>
                    <div className="h-1.5 w-full rounded-xs bg-slate-100" />
                    <div className="mt-1 h-1 w-3/4 rounded-xs bg-slate-200" />
                  </div>
                )}
              </div>

              <span
                className={`text-xs font-semibold whitespace-nowrap ${
                  isSelected
                    ? 'text-blue-700 dark:text-blue-300'
                    : 'text-slate-900 dark:text-slate-100'
                }`}
              >
                {variant.label}
              </span>
              <span className="mt-0.5 line-clamp-1 text-[10px] text-slate-500 dark:text-slate-400">
                {variant.summary}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
