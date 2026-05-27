import { Home, Search } from "lucide-react";
import { ButtonLink } from "@/components/ui";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-ink bg-radial-violet px-5 py-10 text-white">
      <div className="max-w-md text-center">
        <Search className="mx-auto text-mint" size={48} />
        <h1 className="mt-6 font-display text-5xl font-black">404</h1>
        <p className="mt-3 text-lg text-muted">Page not found</p>
<p className="mt-2 text-sm text-muted">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <ButtonLink href="/" className="mt-8 inline-flex gap-2">
          <Home size={18} /> Back to home
        </ButtonLink>
      </div>
    </main>
  );
}
