import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Tokpulse | AI TikTok Growth Platform",
  description: "Analyze your TikTok account, get Claude-powered growth advice, and plan your next viral week.",
  openGraph: {
    title: "Tokpulse",
    description: "AI-powered TikTok growth dashboards for creators.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-body antialiased">
        {children}
        <Footer />
      </body>
    </html>
  );
}
