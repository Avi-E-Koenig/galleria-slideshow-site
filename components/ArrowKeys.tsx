'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

/**
 * ← / → step through the slideshow, like the footer links. Off while the lightbox is open.
 * The target is read from the footer's rel="prev|next" links when the key is pressed, not
 * captured from props: during a view transition the old page's listener can still be the
 * live one, and it would step from the painting you just left.
 */
export function ArrowKeys() {
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (document.querySelector('dialog[open]')) return;
      const rel = e.key === 'ArrowLeft' ? 'prev' : e.key === 'ArrowRight' ? 'next' : undefined;
      const link = rel && document.querySelector<HTMLAnchorElement>(`a[rel="${rel}"]`);
      if (link) router.push(link.pathname);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [router]);

  return null;
}
