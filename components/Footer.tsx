import Link from "next/link";
import { Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface/50 px-5 py-12 sm:px-8 text-muted">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <h3 className="font-display text-lg font-black text-white">Tokpulse</h3>
            <p className="mt-3 text-sm">AI-powered growth intelligence for TikTok creators.</p>
          </div>
          <div>
            <h4 className="font-bold text-white">Product</h4>
            <nav className="mt-4 space-y-2 text-sm">
              <Link href="/dashboard" className="block hover:text-white transition">Dashboard</Link>
              <Link href="/pricing" className="block hover:text-white transition">Pricing</Link>
              <Link href="/ai-advisor" className="block hover:text-white transition">AI Advisor</Link>
            </nav>
          </div>
          <div>
            <h4 className="font-bold text-white">Legal</h4>
            <nav className="mt-4 space-y-2 text-sm">
              <Link href="/privacy" className="block hover:text-white transition">Privacy Policy</Link>
              <Link href="/terms" className="block hover:text-white transition">Terms of Service</Link>
              <Link href="/contact" className="block hover:text-white transition">Contact</Link>
            </nav>
          </div>
          <div>
            <h4 className="font-bold text-white">Connect</h4>
            <nav className="mt-4 space-y-2 text-sm">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="block hover:text-white transition">Twitter</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="block hover:text-white transition">Instagram</a>
              <a href="mailto:hello@tokpulse.com" className="flex items-center gap-2 hover:text-white transition">
                <Mail size={16} /> Email
              </a>
            </nav>
          </div>
        </div>
        <div className="mt-12 border-t border-line pt-8 flex flex-col gap-2 text-center text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Tokpulse. All rights reserved.</p>
          <p>Built for TikTok creators, powered by Claude AI.</p>
        </div>
      </div>
    </footer>
  );
}
