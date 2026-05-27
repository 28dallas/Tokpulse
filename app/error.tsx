"use client";

import { AlertCircle, Home } from "lucide-react";
import { ButtonLink } from "@/components/ui";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-ink bg-radial-pink px-5 py-10 text-white">
      <div className="max-w-md text-center">
        <AlertCircle className="mx-auto text-pink" size={48} />
        <h1 className="mt-6 font-display text-4xl font-black">Something went wrong</h1>
        <p className="mt-3 text-muted">{error.message || "An unexpected error occurred. Please try again."}</p>
        <div className="mt-8 flex gap-3">
          <ButtonLink href="/" className="flex-1">
            <Home size={18} /> Home
          </ButtonLink>
          <button onClick={reset} className="flex-1 rounded-md bg-violet px-4 py-3 font-bold text-white hover:bg-violet/80 transition">
            Try again
          </button>
        </div>
      </div>
    </main>
  );
}
