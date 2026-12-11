import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ViewTransition } from 'react';
import { FadeImage } from '@/components/FadeImage';
import { SiteHeader } from '@/components/SiteHeader';
import { SlideFooter } from '@/components/SlideFooter';
import { ViewImage } from '@/components/ViewImage';
import { assetUrl, getPainting, paintings } from '@/lib/paintings';

// Static export: only these 15 slugs exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return paintings.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<'/[slug]'>): Promise<Metadata> {
  const found = getPainting((await params).slug);
  if (!found) return {};
  const { name, artist } = found.painting;
  return { title: `${name} by ${artist.name} | Galleria` };
}

export default async function Slide({ params }: PageProps<'/[slug]'>) {
  const found = getPainting((await params).slug);
  if (!found) notFound();
  const { painting, index } = found;
  const { images, artist } = painting;

  return (
    <>
      <SiteHeader slideshow={{ href: '/', label: 'Stop slideshow' }} />
      {/* Crossfades the page content on navigation (header and footer stay put) */}
      <ViewTransition default="page-fade">
        <main className="wrapper">
          <article className="painting">
            <div className="painting__intro">
              <div className="painting__hero">
                {/* Same name as the gallery card's image: the card morphs into this hero */}
                <ViewTransition name={`painting-${painting.slug}`} share="morph" default="none">
                  <picture>
                    <source media="(width >= 48em)" srcSet={assetUrl(images.hero.large)} />
                    <img
                      src={assetUrl(images.hero.small)}
                      alt={painting.name}
                      width="654"
                      height="560"
                      fetchPriority="high" // the LCP image: start loading it first
                    />
                  </picture>
                </ViewTransition>
                <ViewImage name={painting.name} src={assetUrl(images.gallery)} />
              </div>
              <div className="painting__heading">
                <h1 className="painting__title">{painting.name}</h1>
                <p className="painting__artist">
                  {artist.name}
                  <span className="visually-hidden">, {painting.year}</span>
                </p>
              </div>
              <FadeImage
                className="painting__portrait"
                src={assetUrl(artist.image)}
                alt={`Portrait of ${artist.name}`}
                width="128"
                height="128"
              />
            </div>
            {/* The big year is drawn by CSS from data-year (decorative, 1.1:1 on white);
                screen readers get it after the artist's name instead. */}
            <div className="painting__about" data-year={painting.year}>
              <div className="painting__text">
                <p>{painting.description}</p>
                <a className="painting__source" href={painting.source}>
                  Go to source
                </a>
              </div>
            </div>
          </article>
        </main>
      </ViewTransition>
      <SlideFooter index={index} />
    </>
  );
}
