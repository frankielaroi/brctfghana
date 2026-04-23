import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hack-Code 2026 | Where Skills Meet Challenge",
  description:
    "The premier cybersecurity competition for ethical hackers, developers, and security researchers. Join 500+ participants from 30+ countries. October 8–10, 2026 in Kumasi, Ghana.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
