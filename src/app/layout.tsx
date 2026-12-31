import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./christmas.css";
import "./newyear.css";
import ChristmasTheme from "@/components/ChristmasTheme";
import NewYearTheme from "@/components/NewYearTheme";
import { themeScript } from "@/lib/season";
import { Toaster } from "@/components/ui/sonner"

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const display = localFont({
  src: "./fonts/Newsreader.woff2",
  variable: "--font-display",
  weight: "200 800",
});

export const metadata: Metadata = {
  title: "Hotel Alvers Mukono",
  description: "Your Tranquil Haven in Mukono, Kampala",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${geistSans.variable} ${display.variable} ${geistMono.variable} antialiased w-full`}
      >
        {children}
        <Toaster />
        <ChristmasTheme />
        <NewYearTheme />
      </body>
    </html>
  );
}
