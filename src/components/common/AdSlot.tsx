import React from 'react';

interface AdSlotProps {
  slotName: string;
  format?: 'horizontal' | 'rectangle';
  className?: string;
}

/**
 * Designated responsive Google AdSense container.
 * Hidden automatically during PDF/print output via `.no-print`.
 * Replace the inner placeholder container with your `<ins class="adsbygoogle">` tag once AdSense is approved.
 */
export const AdSlot: React.FC<AdSlotProps> = ({
  slotName,
  format = 'horizontal',
  className = '',
}) => {
  const heightClass = format === 'rectangle' ? 'min-h-[250px]' : 'min-h-[90px]';

  return (
    <aside
      aria-label={`Advertisement space: ${slotName}`}
      data-ad-slot={slotName}
      className={`no-print my-6 w-full ${className}`}
    >
      <div
        className={`flex w-full flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-slate-100/60 px-4 py-3 text-center dark:border-slate-800/80 dark:bg-slate-900/40 ${heightClass}`}
      >
        <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
          Advertisement
        </span>
        <span className="mt-0.5 text-xs text-slate-400 dark:text-slate-600">
          Reserved responsive ad unit ({slotName})
        </span>
      </div>
    </aside>
  );
};
