import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Stack Compass — Travel Platform Backend Advisor",
  description:
    "A 6-question intake that compares Supabase, Firebase, AWS, Xano, and Next.js + Postgres for a travel platform backend.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 antialiased">
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
