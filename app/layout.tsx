import type { Metadata } from 'next';
import { Bricolage_Grotesque, Geist_Mono, DM_Sans, Inter } from 'next/font/google';
import './globals.css';
import Cursor from '@/app/cursor';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.brctf.com' || "https://brctf.vercel.app";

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
    default: 'brCTF - Where Cyber Talent Competes',
    template: '%s | brCTF',
  },
  description: 'Ghana’s premier 24-hour cybersecurity competition.',
  applicationName: 'brCTF',
  keywords: [
    'brCTF',
    'CTF Ghana',
    'cybersecurity competition',
    'capture the flag',
    'ethical hacking',
    'Ghana cyber event',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'brCTF',
    title: 'brCTF - Where Cyber Talent Competes',
    description: 'Ghana’s premier 24-hour cybersecurity competition.',
    locale: 'en_GH',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'brCTF - Where Cyber Talent Competes',
    description: 'Ghana’s premier 24-hour cybersecurity competition.',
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
      <body className="antialiased">
        <Cursor />
        {children}
      </body>
    </html>
  );
}