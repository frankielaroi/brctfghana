import type { Metadata } from 'next';
import { Bricolage_Grotesque, Geist_Mono, DM_Sans } from 'next/font/google';
import './globals.css';
import Cursor from '@/app/cursor';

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

export const metadata: Metadata = {
  title: 'brCTF 2026 — The Black Star Edition',
  description: 'Ghana’s premier 24-hour cybersecurity competition.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${geistMono.variable} ${dmSans.variable}`}>
      <body className="antialiased">
        <Cursor />
        {children}
      </body>
    </html>
  );
}