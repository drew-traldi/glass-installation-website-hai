import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ClearEdge Glass Co. | Residential & Commercial Glass Installation",
  description:
    "Professional residential and commercial glass installation services for windows, storefronts, shower enclosures, mirrors, glass doors, and emergency glass repair.",
  keywords:
    "glass installation, glass repair, window glass replacement, storefront glass, shower doors, commercial glass, residential glass",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
