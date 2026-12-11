'use client';

import type { ComponentProps } from 'react';

/**
 * An <img> that fades in when it finishes loading. Only images still loading
 * when this runs get `data-loading` (hidden by CSS), so images that loaded before
 * hydration never blink, LCP isn't held back, and without JS nothing is hidden.
 */
export function FadeImage({ className, alt, ...props }: ComponentProps<'img'>) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- pre-sized static assets
    <img
      {...props}
      alt={alt}
      className={['fade-image', className].filter(Boolean).join(' ')}
      ref={(img) => {
        if (!img || img.complete) return;
        img.setAttribute('data-loading', '');
        const done = () => img.removeAttribute('data-loading');
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
      }}
    />
  );
}
