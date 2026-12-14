import { useState, type ReactNode } from 'react';
import { Store } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  fallbackSlot?: ReactNode;
}

/**
 * Resilient image component enforcing referrerPolicy="no-referrer" and a
 * polished typographic/SVG fallback surface if an asset is absent or fails to load.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
  fallbackSlot,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    if (fallbackSlot) {
      return <>{fallbackSlot}</>;
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200/70 p-6 text-center ${className}`}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-[#0F5257] shadow-xs">
          <Store className="h-5 w-5" aria-hidden="true" />
        </div>
        {fallbackTitle && (
          <p className="font-display text-base font-semibold text-slate-900 line-clamp-1">
            {fallbackTitle}
          </p>
        )}
        {fallbackSubtitle && (
          <p className="mt-0.5 text-xs text-slate-500">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
