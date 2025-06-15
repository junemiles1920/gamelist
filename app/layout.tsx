import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GameHub - Discover and Play Amazing Games",
  description:
    "A modern game collection platform featuring the best online games. Play instantly or download to enjoy offline.",
  keywords: "games, online games, download games, gaming platform, free games",
  authors: [{ name: "GameHub Team" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "GameHub - Discover and Play Amazing Games",
    description:
      "A modern game collection platform featuring the best online games.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "GameHub - Discover and Play Amazing Games",
    description:
      "A modern game collection platform featuring the best online games.",
  },
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        {/* <link rel="icon" href="/favicon.png" type="image/png" sizes="32x32" /> */}
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
