import React, { useRef } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import { useAppStore } from '../../context/AppContext';

interface LogoUploaderProps {
  logo: string;
  onChange: (dataUrl: string) => void;
  label?: string;
}

export const LogoUploader: React.FC<LogoUploaderProps> = ({
  logo,
  onChange,
  label = 'Business Logo',
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { notify } = useAppStore();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      notify('Please select a valid PNG, JPG, SVG, or WebP image file.', 'error');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      notify('Logo file must be under 2 MB.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;

      // Resize raster images gently so LocalStorage stays lightweight
      if (file.type === 'image/svg+xml') {
        onChange(result);
        return;
      }

      const img = new Image();
      img.onload = () => {
        const maxDim = 360;
        let width = img.width;
        let height = img.height;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          onChange(canvas.toDataURL('image/png', 0.9));
        } else {
          onChange(result);
        }
      };
      img.onerror = () => onChange(result);
      img.src = result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>
      <div className="flex items-center gap-3">
        {logo ? (
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-700">
            <img
              src={logo}
              alt="Business logo preview"
              className="max-h-full max-w-full object-contain"
            />
          </div>
        ) : (
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 text-slate-400 dark:border-slate-700 dark:bg-slate-800/60">
            <ImagePlus className="h-5 w-5" />
          </div>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml"
            onChange={handleFileChange}
            className="sr-only"
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {logo ? 'Change Logo' : 'Upload Logo'}
          </button>
          {logo && (
            <button
              type="button"
              onClick={() => onChange('')}
              aria-label="Remove logo"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 dark:border-slate-700 dark:text-red-400 dark:hover:bg-red-950/40"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Remove</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
