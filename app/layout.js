import { Archivo, Space_Grotesk, Hind_Siliguri } from 'next/font/google';
import './globals.css';

const sans = Space_Grotesk({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const display = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-display', display: 'swap' });
const bangla = Hind_Siliguri({
  subsets: ['bengali'],
  weight: ['500'],
  variable: '--font-bangla',
  display: 'swap',
});

const description =
  'Web developer from Chattogram, Bangladesh. I build fast, clean websites with React and Next.js, and design the banners, posters and promo videos that go on them.';

const preview = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: 'Muhammad Sami, web developer from Chattogram, Bangladesh',
};

export const metadata = {
  metadataBase: new URL('https://muhammad-sami-one.vercel.app'),
  title: 'Muhammad Sami | Web Developer, Chattogram',
  description,
  openGraph: {
    title: 'Muhammad Sami | Web Developer',
    description,
    type: 'website',
    images: [preview],
  },
  twitter: {
    card: 'summary_large_image',
    images: [preview],
  },
};

export const viewport = {
  themeColor: '#191816',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} ${bangla.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Lets scroll reveals start hidden only when JS is running, so content never disappears without it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
