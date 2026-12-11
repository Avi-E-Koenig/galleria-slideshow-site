import { ViewTransition } from 'react';
import { ArtCard } from '@/components/ArtCard';
import { SiteHeader } from '@/components/SiteHeader';
import { columnOf, rowSpan } from '@/lib/masonry';
import { paintings, thumbnailHeight } from '@/lib/paintings';

export default async function Home() {
  const heights = await Promise.all(paintings.map(thumbnailHeight));

  return (
    <>
      <SiteHeader slideshow={{ href: `/${paintings[0].slug}`, label: 'Start slideshow' }} />
      {/* Crossfades the page content on navigation (header and footer stay put) */}
      <ViewTransition default="page-fade">
        <main className="wrapper">
          <h1 className="visually-hidden">Galleria: a collection of famous paintings</h1>
          <ul className="gallery">
            {paintings.map((painting, i) => (
              <li
                key={painting.slug}
                style={
                  {
                    '--span': rowSpan(heights[i]),
                    '--col-tablet': columnOf('tablet', i),
                    '--col-desktop': columnOf('desktop', i),
                  } as React.CSSProperties
                }
              >
                <ArtCard painting={painting} height={heights[i]} />
              </li>
            ))}
          </ul>
        </main>
      </ViewTransition>
    </>
  );
}
