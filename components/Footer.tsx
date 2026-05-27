import Link from "next/link";
import { Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink px-5 py-16 sm:px-8 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-4 mb-12">
          <div>
            <h3 className="font-display text-2xl font-black bg-gradient-to-r from-mint via-violet to-pink bg-clip-text text-transparent">Tokpulse</h3>
            <p className="mt-3 text-sm text-muted leading-relaxed">AI-powered growth for TikTok creators. Get scanned. Get seen. Grow.</p>
          </div>
          <div>
            <h4 className="font-bold text-white uppercase text-xs tracking-wider">Product</h4>
            <nav className="mt-4 space-y-3 text-sm">
              <Link href="/dashboard" className="text-muted hover:text-mint transition duration-200">Dashboard</Link>
              <Link href="/pricing" className="text-muted hover:text-violet transition duration-200">Pricing</Link>
              <Link href="/ai-advisor" className="text-muted hover:text-pink transition duration-200">AI Advisor</Link>
            </nav>
          </div>
          <div>
            <h4 className="font-bold text-white uppercase text-xs tracking-wider">Legal</h4>
            <nav className="mt-4 space-y-3 text-sm">
              <Link href="/privacy" className="text-muted hover:text-mint transition duration-200">Privacy</Link>
              <Link href="/terms" className="text-muted hover:text-violet transition duration-200">Terms</Link>
              <Link href="/contact" className="text-muted hover:text-pink transition duration-200">Contact</Link>
            </nav>
          </div>
          <div>
            <h4 className="font-bold text-white uppercase text-xs tracking-wider">Connect</h4>
            <nav className="mt-4 space-y-3 text-sm">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-mint transition duration-200 flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-mint"></span> Twitter
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-violet transition duration-200 flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-violet"></span> Instagram
              </a>
              <a href="mailto:hello@tokpulse.com" className="text-muted hover:text-pink transition duration-200 flex items-center gap-2">
                <Mail size={16} /> hello@tokpulse.com
              </a>
            </nav>
          </div>
        </div>
        <div className="border-t border-line pt-8">
          <div className="grid sm:grid-cols-2 gap-4 items-center">
            <p className="text-xs text-muted">&copy; 2026 Tokpulse. All rights reserved.</p>
            <p className="text-xs text-muted text-right sm:text-left">Made for creators who take themselves seriously.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
