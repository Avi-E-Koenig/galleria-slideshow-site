import Link from 'next/link';

type Props = {
  /** On the gallery: "Start slideshow" → first painting. On a slide: "Stop slideshow" → gallery. */
  slideshow: { href: string; label: string };
};

export function SiteHeader({ slideshow }: Props) {
  return (
    <header className="site-header" style={{ viewTransitionName: 'site-header' }}>
      <Link href="/" className="site-header__logo">
        {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, nothing to optimise */}
        <img src="/assets/shared/logo.svg" alt="Galleria home" width="170" height="48" />
      </Link>
      <Link href={slideshow.href} className="site-header__toggle">
        {slideshow.label}
      </Link>
    </header>
  );
}
