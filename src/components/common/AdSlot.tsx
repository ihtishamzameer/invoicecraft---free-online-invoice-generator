import React from 'react';

interface AdSlotProps {
  slotName: string;
  adSlotId?: string;
  format?: 'horizontal' | 'rectangle';
  className?: string;
}

/**
 * Non-intrusive Google AdSense container.
 * Renders only when a live AdSense slot ID is configured so visitors never see empty placeholder boxes
 * and Core Web Vitals (CLS) remain unaffected. Automatically hidden during print/PDF export.
 */
export const AdSlot: React.FC<AdSlotProps> = ({
  slotName,
  adSlotId,
  format = 'horizontal',
  className = '',
}) => {
  if (!adSlotId) {
    return null;
  }

  return (
    <aside
      aria-label={`Sponsored advertisement: ${slotName}`}
      data-ad-slot={slotName}
      className={`no-print my-6 w-full overflow-hidden ${className}`}
    >
      <ins
        className="adsbygoogle block w-full"
        style={{ display: 'block', minHeight: format === 'rectangle' ? '250px' : '90px' }}
        data-ad-client="ca-pub-3811621929909147"
        data-ad-slot={adSlotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
};
