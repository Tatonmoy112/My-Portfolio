import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Security } from "@/components/Security";
import StickyName from "@/components/StickyName";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tanvir Ahmed Tonmoy | Junior Software Engineer & Full Stack Developer",
  description: "Personal portfolio of Tanvir Ahmed Tonmoy, Junior Software Engineer at Trends Bird Limited. Specializing in React, Flutter, Python, and Full Stack Development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 selection:bg-accent/15 selection:text-accent" suppressHydrationWarning>
        <Security />
        <StickyName />

        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
