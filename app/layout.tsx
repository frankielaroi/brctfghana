import type { Metadata } from 'next';
import { Bricolage_Grotesque, Geist_Mono, DM_Sans, Inter } from 'next/font/google';
import './globals.css';
import Cursor from '@/app/cursor';
import { BrCTFSchema } from '@/app/schema';
import { Analytics } from "@vercel/analytics/next"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.brctfghana.com' || "https://brctf.vercel.app";

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'brCTF - Ghana\'s Premier 24-Hour Cybersecurity Competition',
    template: '%s | brCTF',
  },
  icons: {
    icon: '/brctf-logo.png',
    shortcut: '/brctf-logo.png',
    apple: '/brctf-logo.png',
  },
  description: 'Break the code and capture the flag. Join Ghana\'s premier 24-hour cybersecurity competition. brCTF 2026 - where cyber talent competes. October 23-25, 2026 in Accra.',
  applicationName: 'brCTF',
  keywords: [
    'brCTF',
    'CTF Ghana',
    'cybersecurity competition',
    'capture the flag',
    'ethical hacking',
    'Ghana cyber event',
    'Accra cybersecurity',
    'CTF competition 2026',
    'capture the flag competition',
    'cybersecurity challenge',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'brCTF',
    title: 'brCTF - Ghana\'s Premier 24-Hour Cybersecurity Competition',
    description: 'Break the code and capture the flag. Join Ghana\'s premier 24-hour cybersecurity competition. October 23-25, 2026 in Accra.',
    locale: 'en_GH',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'brCTF - Where Cyber Talent Competes',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'brCTF - Ghana\'s Premier CTF Competition',
    description: 'Break the code and capture the flag. Ghana\'s premier 24-hour cybersecurity competition. October 23-25, 2026.',
    creator: '@brctfgh',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  category: 'technology',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${geistMono.variable} ${dmSans.variable} ${inter.variable}`}>
      <head>
        <BrCTFSchema />
        <link rel="canonical" href={siteUrl} />
        <meta name="theme-color" content="#DC2626" />
      </head>
      <body className="antialiased">
        <Cursor />
        <Analytics />
        {children}
      </body>
    </html>
  );
}
