import type { Metadata } from 'next';
import { Libre_Baskerville } from 'next/font/google';
import './styles/main.scss';

// Self-hosted at build time by next/font: no request to Google at runtime.
const libreBaskerville = Libre_Baskerville({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-libre-baskerville',
});

export const metadata: Metadata = {
  title: 'Frontend Mentor | Galleria slideshow site',
  description: 'An art gallery slideshow: a masonry gallery of 15 paintings with a lightbox view.',
  icons: { icon: '/assets/favicon-32x32.png' },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={libreBaskerville.variable}>
      <body>{children}</body>
    </html>
  );
}
