import Link from 'next/link';
import { assetUrl, type Painting } from '@/lib/paintings';

export function ArtCard({ painting, height }: { painting: Painting; height: number }) {
  return (
    <Link
      href={`/${painting.slug}`}
      className="art-card"
      style={{ '--height': `${height}px` } as React.CSSProperties}
    >
      {/* Decorative: the link is named by the title and artist below */}
      {/* eslint-disable-next-line @next/next/no-img-element -- assets are pre-sized, static export */}
      <img
        className="art-card__image"
        src={assetUrl(painting.images.thumbnail)}
        alt=""
        width="327"
        height={height}
      />
      <span className="art-card__info">
        <h2 className="art-card__title">{painting.name}</h2>
        <span className="art-card__artist">{painting.artist.name}</span>
      </span>
    </Link>
  );
}
