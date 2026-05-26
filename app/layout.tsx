import type { Metadata } from "next";
import "./globals.css";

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
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
