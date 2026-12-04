import React from 'react';

interface BrandLogoProps {
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  showWordmark = true,
  size = 'md',
  className = '',
}) => {
  const iconDimensions =
    size === 'lg' ? 'h-9 w-9' : size === 'sm' ? 'h-7 w-7' : 'h-8 w-8';
  const textSize =
    size === 'lg' ? 'text-xl' : size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 40 40"
        fill="none"
        role="img"
        aria-label="InvoiceGenTool logo"
        className={`${iconDimensions} shrink-0`}
      >
        <rect width="40" height="40" rx="10" fill="#2563EB" />
        <path
          d="M12.5 9.5H23.2L28.5 14.8V29.5C28.5 30.6046 27.6046 31.5 26.5 31.5H12.5C11.3954 31.5 10.5 30.6046 10.5 29.5V11.5C10.5 10.3954 11.3954 9.5 12.5 9.5Z"
          fill="#FFFFFF"
        />
        <path d="M23 9.5V15H28.5L23 9.5Z" fill="#93C5FD" />
        <rect x="14" y="16.5" width="7.5" height="2" rx="1" fill="#2563EB" />
        <rect x="14" y="20.5" width="11" height="2" rx="1" fill="#CBD5E1" />
        <rect x="14" y="24.5" width="6.5" height="2" rx="1" fill="#CBD5E1" />
        <circle cx="26.5" cy="26.5" r="5.5" fill="#0F172A" />
        <path
          d="M24.2 26.6L25.8 28.2L29 24.9"
          stroke="#34D399"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {showWordmark && (
        <span
          className={`font-display ${textSize} font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap`}
        >
          Invoice<span className="text-blue-600 dark:text-blue-400">GenTool</span>
        </span>
      )}
    </span>
  );
};
