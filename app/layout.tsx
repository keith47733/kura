import AppHeader from "@/components/AppHeader";
import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import React, { Suspense } from "react";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  title: "Kura | Personal Media Storehouse",
  description: "Japandi Minimalist Personal Media Storehouse",
  applicationName: "Kura",
  icons: {
    icon: [
      { url: "/icon-32.png?v=3", sizes: "32x32", type: "image/png" },
      { url: "/icon-16.png?v=3", sizes: "16x16", type: "image/png" },
      { url: "/icon-192.png?v=3", sizes: "192x192", type: "image/png" },
      { url: "/favicon.ico?v=3", sizes: "48x48", type: "image/x-icon" },
    ],
    shortcut: ["/icon-32.png?v=3"],
    apple: [
      { url: "/apple-icon.png?v=3", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Kura | Personal Media Storehouse",
    description: "Japandi Minimalist Personal Media Storehouse",
    siteName: "Kura",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Kura | Personal Media Storehouse",
    description: "Japandi Minimalist Personal Media Storehouse",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${ibmPlexMono.variable}`}>
      <body
        className={`${inter.variable} ${ibmPlexMono.variable} flex min-h-screen flex-col bg-canvas font-sans text-zinc-800 antialiased`}
      >
        <Suspense fallback={null}>
          <AppHeader />
        </Suspense>

        <main className="min-w-0 flex-1 overflow-x-hidden p-3 sm:p-4 md:p-6">
          {children}
        </main>
      </body>
    </html>
  );
}
