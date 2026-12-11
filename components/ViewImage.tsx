/** Opens the full painting. Without JavaScript it is a plain link to the image file. */
export function ViewImage({ name, src }: { name: string; src: string }) {
  return (
    <a className="view-image" href={src}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static SVG icon */}
      <img src="/assets/shared/icon-view-image.svg" alt="" width="12" height="12" />
      View image<span className="visually-hidden">: {name}</span>
    </a>
  );
}
