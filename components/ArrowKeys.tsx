'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

/** ← / → step through the slideshow, like the footer links. Off while the lightbox is open. */
export function ArrowKeys({ prev, next }: { prev?: string; next?: string }) {
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (document.querySelector('dialog[open]')) return;
      const to = e.key === 'ArrowLeft' ? prev : e.key === 'ArrowRight' ? next : undefined;
      if (to) router.push(to);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [router, prev, next]);

  return null;
}
