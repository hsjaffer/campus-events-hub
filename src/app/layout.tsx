import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getServerConfig } from "@/lib/env";

export const metadata: Metadata = {
  title: "COMSATS Campus Events Hub | CSC337 Assignment 3",
  description:
    "Next.js App Router application showcasing Server Components, Client Components, Dynamic Routes, API Route Handlers, and Vercel deployment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { campusName, studentName, studentRegNo } = getServerConfig();

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col antialiased">
        <Header campusName={campusName} />
        <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-10">
          {children}
        </main>
        <Footer studentName={studentName} studentRegNo={studentRegNo} />
      </body>
    </html>
  );
}
