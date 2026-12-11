# Frontend Mentor - Galleria slideshow site solution

This is a solution to the [Galleria slideshow site challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/galleria-slideshow-site-tEA4pwsa6). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Running it locally](#running-it-locally)
  - [Why Next.js for a static site](#why-nextjs-for-a-static-site)
  - [How the CSS is organised: CUBE CSS in Sass](#how-the-css-is-organised-cube-css-in-sass)
  - [The masonry gallery, with no JavaScript in the browser](#the-masonry-gallery-with-no-javascript-in-the-browser)
  - [The painting page](#the-painting-page)
  - [The lightbox](#the-lightbox)
  - [Page transitions and image fade-in](#page-transitions-and-image-fade-in)
  - [Where I changed the design, and why](#where-i-changed-the-design-and-why)
  - [What I learned](#what-i-learned)
  - [What tripped me up](#what-tripped-me-up)
  - [Checks](#checks)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

An art gallery: a masonry grid of 15 paintings, then a slideshow with one page per painting, previous/next links and a lightbox for the full image. Built for Frontend Mentor's Advanced CSS techniques path with Next.js (exported as a static site), Sass organised with CUBE CSS, and only two small client components.

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Navigate the slideshow and view each painting in a lightbox

### Screenshot

![A painting page at desktop width: Starry Night on the left with the VIEW IMAGE button, the title and Van Gogh's portrait in the middle, the description over a large faint 1889 on the right, and the progress line with previous/next arrows at the bottom](./screenshot.jpg)

<img src="./screenshot-mobile.jpg" alt="The gallery on a 375px phone: a single column of painting cards" width="375">

### Links

- Solution URL: [Galleria on Frontend Mentor](https://www.frontendmentor.io/solutions/galleria-nextjs-static-export-sass-cube-css-only-masonry-dialog-L7xe0rAJnP)
- Code: [GitHub repository](https://github.com/Avi-E-Koenig/galleria-slideshow-site)
- Live Site URL: [galleria-slideshow-site-rose.vercel.app](https://galleria-slideshow-site-rose.vercel.app/)

## My process

### Built with

- [Next.js](https://nextjs.org/) 16 (App Router) with `output: 'export'`: every page is prerendered HTML, hosted on [Vercel](https://vercel.com/)
- React 19 and TypeScript
- [Sass](https://sass-lang.com/) (SCSS) organised with [CUBE CSS](https://cube.fyi/), linted with Stylelint (`stylelint-config-standard-scss`) and formatted with Prettier
- CSS Grid (masonry with `grid-auto-flow: dense`), container query units, a native `<dialog>`
- Libre Baskerville self-hosted by `next/font`
- [Vitest](https://vitest.dev/) for the gallery layout data, Playwright for behaviour tests in Chromium, Firefox and WebKit

### Running it locally

```sh
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm test           # Vitest
npm run lint && npm run lint:css
```

### Why Next.js for a static site

The challenge ships 16 HTML files and a `data.json`. I wanted one source of truth and real URLs for every painting, so the slideshow works when shared or reloaded and without JavaScript. With the App Router, `app/[slug]/page.tsx` plus `generateStaticParams` builds all 15 painting pages from `data.json` at build time (`dynamicParams = false`, so any other path is a 404). `output: 'export'` turns the whole site into plain HTML, CSS and a little JS.

Everything is a server component except two: the lightbox (`ViewImage`) and the arrow keys (`ArrowKeys`). The previous/next arrows are plain links, so the slideshow works before the JavaScript loads. The cost is the framework's JavaScript: about 175 kB gzipped (Next.js router plus React) for a mostly static site. Lighthouse still gives 100 for performance on the gallery and 97–100 on the painting pages (mobile LCP is the hero JPEG on a simulated slow 4G connection).

### How the CSS is organised: CUBE CSS in Sass

There are no CSS Modules: `app/styles/main.scss` is imported once in the root layout and loads the layers in cascade order.

1. **Global**: `_tokens.scss` turns the Figma variables into custom properties (colours, spacing, the font) and holds the two breakpoints as Sass variables plus an `mq()` mixin, because media queries can't read custom properties. Then a reset and the body styles.
2. **Compositions**: `wrapper` (the page gutter). The gallery grid is a block here because it only exists once.
3. **Utilities**: `visually-hidden`.
4. **Blocks**: one partial per component (`site-header`, `gallery`, `art-card`, `painting`, `view-image`, `slide-footer`, `lightbox`), named BEM-style and checked by a Stylelint pattern.
5. **Exceptions**: state comes from attributes and native states rather than classes: `dialog[open]`, `:hover` / `:focus-visible`, and a `--disabled` modifier on the missing previous/next step.

Values that come from the data and change per item go in custom properties set inline: a card's height, row span and column (`--height`, `--span`, `--col-tablet`, `--col-desktop`) and the footer's `--progress`. The rules that use them stay in the Sass.

### The masonry gallery, with no JavaScript in the browser

The design's columns are arranged by hand. They aren't round-robin, and they aren't "next card into the shortest column" either: Basket of Apples (data item 10) sits in column 4 on desktop, and the tablet layout swaps items 10 and 11. So `lib/masonry.ts` copies the placement from the Figma tablet and desktop frames as column lists, and Vitest checks that every painting appears exactly once and that each column keeps data order.

The grid has 5px rows. Each card spans `(height + 40px gap) / 5` rows; the height is the thumbnail's natural height, read at build time with `image-size`, because the design shows every card at its thumbnail's height. From tablet up each card is pinned to its column with `grid-column: var(--col-desktop)`. With `grid-auto-flow: dense`, the browser then places it at the first free row in that column. The DOM keeps `data.json` order, so the Tab order moves across the tops of the columns the way the design reads, and since the layout is plain CSS there's no layout shift.

### The painting page

- An art-directed `<picture>`: the small hero on phones, the large one from 768px. The hero is the LCP element, so it loads with `fetchPriority="high"`.
- From tablet up the white heading box overlaps the hero. The intro is a three-column grid (`243fr 232fr 213fr` on tablet, `403fr 72fr 373fr` on desktop): the hero spans columns 1–2 and the heading box spans 2–3, as in the Figma frames.
- **The big year is decorative.** At 1.1:1 on white it can't be read, so it's CSS generated content with empty alternative text (`content: attr(data-year) / ""`): screen readers skip it and axe doesn't test it. The year is read out after the artist's name instead, in visually hidden text.
- On narrow desktops (1200–1440px) the description column is an inline-size container and the year scales with it (`font-size: min(12.5rem, 42cqi)`). Before, the 200px glyphs set the column's minimum width, the hero took all the shrinking, and long titles wrapped onto five lines.
- The footer's progress line is a gradient sized by `--progress`. It's hidden from screen readers, which hear "Painting 1 of 15" instead. Previous/next links are named after the painting they go to ("Next painting: Girl with a Pearl Earring"). On the first and last slide the missing step shows the design's faded icon and isn't a link.
- ← and → step through the slideshow (not while the lightbox is open).

### The lightbox

VIEW IMAGE is rendered as a link to the full image, so it works without JavaScript. Once the page is hydrated, a click opens a native `<dialog>` with `showModal()`. The browser handles the focus trap, Esc, the backdrop's inertness and returning focus to the button. CLOSE is a `form[method=dialog]` button, a click on the backdrop also closes it, and `html:has(.lightbox[open])` stops the page behind from scrolling.

### Page transitions and image fade-in

Added after submitting. React's `<ViewTransition>` drives the browser's View Transitions API:

- The page content crossfades on every navigation, while the header and footer stay put (each has its own `view-transition-name`, with the animation switched off).
- A gallery card's image and the painting's hero share a name, so the card morphs into the hero and back. They have different aspect ratios, so the snapshots get `object-fit: cover` plus `overflow: clip`; snapshots don't clip like an `<img>` does.
- Images fade in when they finish loading. `FadeImage` hides only the images that are still loading when it hydrates, so nothing already painted blinks and the LCP hero isn't delayed.
- With `prefers-reduced-motion` nothing animates, and browsers without the API just switch pages instantly.

What tripped me up: during a transition, the arrow-key listener from the page being left could still be the live one, so → stepped from the old slide. The keys now read the footer's `rel="prev"` / `rel="next"` links when pressed.

### Where I changed the design, and why

Each change fixes a contrast failure I measured. Everything else follows the Figma file.

| Design                                                   | Measured                                          | Change                                         |
| -------------------------------------------------------- | ------------------------------------------------- | ---------------------------------------------- |
| Grey text #7d7d7d on white                               | 4.12:1 (AA needs 4.5)                             | #767676, 4.54:1                                |
| Description text where it crosses the big #f3f3f3 year   | 4.09:1                                            | #6e6e6e, 4.60:1                                |
| White card titles over the gradient on bright paintings  | 2.50:1 (Great Wave), 2.77:1 (Boy in the Red Vest) | a soft dark text-shadow, 3.1:1 or more         |
| VIEW IMAGE hover: white text on a 25% white veil         | 1.13:1 on Great Wave                              | a dark halo on the text and icon while hovered |
| Previous/next hover fades to 15%, the same as "disabled" | about 1.4:1                                       | 50% on hover                                   |

Four of these measurements are of text over photographs, which axe can't calculate. I took them from screenshots, using the 5th-percentile background pixel behind the text.

### What I learned

- **`grid-auto-flow: dense` plus a fixed column gives you masonry today.** Each item gets its column from the design and the browser stacks it, without `grid-template-rows: masonry` support and without measuring heights in JavaScript.
- **Generated content can carry empty alt text.** `content: attr(data-year) / ""` is how CSS says "this text is only decoration", for screen readers and for axe alike.

### What tripped me up

- **The design's column order looked like a rule but isn't one.** I first assumed round-robin, then "shortest column first"; neither matches Figma. The fix was to stop deriving it and copy the placement as data, with a test that keeps the lists honest.
- **axe checks `aria-hidden` text.** My first version of the year was an `aria-hidden` paragraph, and axe still reported it as a contrast violation.
- **Min-content can hijack a flex layout.** One huge word (the year) stopped its column from shrinking, so the hero shrank instead and long titles wrapped onto five lines at 1200px. A container query unit on the decoration removed the dependency.
- **A `<span>` can't contain a heading**, even inside a link. html-validate caught it, so the card info became a `<div>`.

### Checks

- axe-core (WCAG 2.2 A/AA and best practices): no violations on the gallery and the painting pages at 375px, 768px and 1440px.
- html-validate on the exported HTML: our markup is clean. What's left is React's own serialisation (`charSet`, `async=""`, a `_R_` id) and the inline custom properties described above.
- Lighthouse on the live site, mobile and desktop: 100 in all four categories on the gallery, and 97–100 performance with 100 in the other three on a painting page. CLS is 0.
- Behaviour tests (Playwright) in Chromium, Firefox and WebKit: gallery order, start/stop slideshow, previous/next links and arrow keys, the lightbox opening as a modal, focus moving in and back, and closing by Esc, the CLOSE button and the backdrop.
- A pixel diff against the Figma frames at 375, 768 and 1440 (2.9–5.2% of pixels differ on the gallery). Most of what's left is image cropping and the design's own text: Figma names the Boy in the Red Vest's painter as Edward Hopper, while `data.json` (correctly) says Paul Cézanne.
- No sideways scrolling or overlapping elements from 320px to 1920px in all three engines. On the gallery the sweep also covered landscape phones, 200% and 400% zoom, and 20px and 32px default text.

### Continued development

- Use `grid-template-rows: masonry` (or `display: grid-lanes`) once browsers ship it, and keep the explicit columns only where the design wants a particular order.

### AI Collaboration

I used [Claude Code](https://claude.com/claude-code) as a pair programmer:

- I chose the stack (Next.js static export on Vercel, Sass with CUBE CSS) and decided every change from the design. Claude read the values from the Figma file and drafted the components, the Sass, the tests and this README.
- Scripted checks compared the build with the design, ran axe-core, html-validate and the behaviour tests, measured contrast over the paintings, and checked screen sizes, zoom and text sizes in three browser engines.

## Author

- Frontend Mentor - [@Avi-E-Koenig](https://www.frontendmentor.io/profile/Avi-E-Koenig)
- GitHub - [@Avi-E-Koenig](https://github.com/Avi-E-Koenig)
