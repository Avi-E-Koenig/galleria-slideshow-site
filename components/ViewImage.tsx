'use client';

import { useRef } from 'react';

/**
 * VIEW IMAGE button + lightbox. Server-rendered as a link to the full image, so it
 * still works without JavaScript; with JS the click opens a native modal <dialog>
 * instead (focus trap, Esc to close and focus return come from the browser).
 */
export function ViewImage({ name, src }: { name: string; src: string }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <a
        className="view-image"
        href={src}
        onClick={(e) => {
          e.preventDefault();
          dialog.current?.showModal();
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- static SVG icon */}
        <img src="/assets/shared/icon-view-image.svg" alt="" width="12" height="12" />
        View image<span className="visually-hidden">: {name}</span>
      </a>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={name}
        // A click on the backdrop lands on the <dialog> itself, not its content
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        <form method="dialog" className="lightbox__close-form">
          <button type="submit" className="lightbox__close">Close</button>
        </form>
        {/* eslint-disable-next-line @next/next/no-img-element -- full-size image, static export */}
        <img className="lightbox__image" src={src} alt={name} loading="lazy" />
      </dialog>
    </>
  );
}
