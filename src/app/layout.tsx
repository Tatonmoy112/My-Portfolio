import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Security } from "@/components/Security";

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
        {/* Vertical Decorative Name (Right) */}
        <div className="fixed right-8 bottom-0 hidden lg:flex flex-col items-center gap-6 z-40">
          <span className="text-vertical text-7xl font-black text-slate-200/50 uppercase select-none tracking-tighter">TANVIR</span>
          <div className="w-px h-32 bg-accent/40"></div>
        </div>

        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
