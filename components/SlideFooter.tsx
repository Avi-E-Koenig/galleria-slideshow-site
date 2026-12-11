import Link from 'next/link';
import { ArrowKeys } from '@/components/ArrowKeys';
import { paintings } from '@/lib/paintings';

/** Slideshow progress, current painting and previous/next links. */
export function SlideFooter({ index }: { index: number }) {
  const painting = paintings[index];
  const prev = paintings[index - 1];
  const next = paintings[index + 1];

  return (
    <footer className="slide-footer" style={{ viewTransitionName: 'slide-footer' }}>
      <div
        className="slide-footer__progress"
        style={{ '--progress': (index + 1) / paintings.length } as React.CSSProperties}
        aria-hidden="true"
      />
      <div className="slide-footer__content">
        <div className="slide-footer__info">
          <p className="slide-footer__title">{painting.name}</p>
          <p className="slide-footer__artist">{painting.artist.name}</p>
          <p className="visually-hidden">
            Painting {index + 1} of {paintings.length}
          </p>
        </div>
        <ArrowKeys />
        <nav className="slide-footer__nav" aria-label="Slideshow">
          <StepLink to={prev} label="Previous painting" icon="back" rel="prev" />
          <StepLink to={next} label="Next painting" icon="next" rel="next" />
        </nav>
      </div>
    </footer>
  );
}

function StepLink({
  to,
  label,
  icon,
  rel,
}: {
  to: (typeof paintings)[number] | undefined;
  label: string;
  icon: 'back' | 'next';
  rel: 'prev' | 'next';
}) {
  // eslint-disable-next-line @next/next/no-img-element -- static SVG icon
  const img = <img src={`/assets/shared/icon-${icon}-button.svg`} alt="" width="26" height="24" />;
  // First/last slide: nothing to go to, so a faded icon only (hidden from screen readers)
  if (!to) return <span className="slide-footer__step slide-footer__step--disabled">{img}</span>;
  return (
    <Link
      className="slide-footer__step"
      href={`/${to.slug}`}
      rel={rel}
      aria-label={`${label}: ${to.name}`}
    >
      {img}
    </Link>
  );
}
