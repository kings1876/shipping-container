'use client';

import { useState } from 'react';
import { Package } from 'lucide-react';
import { imageSrcSet } from '../lib/imageSet';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  /** The above-the-fold image of a page: loads immediately at high priority instead of lazily. */
  priority?: boolean;
  /** Display width hint for the browser; defaults suit the hero (priority) and the card grids. */
  sizes?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle, priority = false, sizes }: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const [plainSrc, setPlainSrc] = useState(false);
  const srcSet = plainSrc ? undefined : imageSrcSet(src, 1376);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-slate-200 text-slate-600 p-6 text-center ${className}`}
      >
        <Package className="w-8 h-8 mb-2 text-slate-500" aria-hidden="true" />
        <span className="text-sm font-medium text-slate-700">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes || (priority ? '(min-width: 1024px) 640px, 100vw' : '(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw') : undefined}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      onError={() => (srcSet ? setPlainSrc(true) : setFailed(true))}
      className={className}
    />
  );
}
