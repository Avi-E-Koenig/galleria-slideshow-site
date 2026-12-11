import Link from 'next/link';
import { ViewTransition } from 'react';
import { FadeImage } from '@/components/FadeImage';
import { assetUrl, type Painting } from '@/lib/paintings';

export function ArtCard({ painting, height }: { painting: Painting; height: number }) {
  return (
    <Link
      href={`/${painting.slug}`}
      className="art-card"
      style={{ '--height': `${height}px` } as React.CSSProperties}
    >
      {/* Decorative: the link is named by the title and artist below. Shares its
          view-transition name with the painting page's hero, so it morphs into it. */}
      <ViewTransition name={`painting-${painting.slug}`} share="morph" default="none">
        <FadeImage
          className="art-card__image"
          src={assetUrl(painting.images.thumbnail)}
          alt=""
          width="327"
          height={height}
        />
      </ViewTransition>
      <div className="art-card__info">
        <h2 className="art-card__title">{painting.name}</h2>
        <p className="art-card__artist">{painting.artist.name}</p>
      </div>
    </Link>
  );
}
