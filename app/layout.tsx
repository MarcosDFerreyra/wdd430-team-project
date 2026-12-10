import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NavLinks from "@/components/NavLinks";
import { Suspense } from "react";

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'CashTrail',
    template: '%s | Cashtrail',
  },
  description:
    'A website to keep track of your expenses.',
  metadataBase: new URL('https://wdd430-team-project-pi.vercel.app/'),
};

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="flex min-h-screen flex-col bg-violet-50 text-lg text-zinc-900 antialiased">
        <ClerkProvider>
          <Header />
          <div className="flex flex-1 flex-wrap">
            <aside className="w-full bg-zinc-800 px-4 py-2 lg:w-64 lg:py-6">
              <Suspense>
              <NavLinks />
              </Suspense>
            </aside>
            <main className="min-w-0 flex-1 bg-violet-50 p-5 sm:p-8">{children}</main>
          </div>
          <Footer />
        </ClerkProvider>
      </body>
    </html>
  );
}
