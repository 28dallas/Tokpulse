import { ButtonLink } from "@/components/ui";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-ink bg-radial-violet px-5 py-12 sm:px-8 text-white">
      <div className="mx-auto max-w-3xl">
        <ButtonLink href="/" variant="secondary" className="mb-8">← Back home</ButtonLink>
        <h1 className="font-display text-4xl font-black">Terms of Service</h1>
        <p className="mt-4 text-muted">Last updated: May 2026</p>

        <div className="mt-8 space-y-6">
          <section>
            <h2 className="font-display text-2xl font-black">1. Acceptance of Terms</h2>
            <p className="mt-3 text-muted leading-relaxed">
              By accessing and using Tokpulse, you accept and agree to be bound by the terms and provision of this agreement.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-black">2. Use License</h2>
            <p className="mt-3 text-muted leading-relaxed">
              Permission is granted to temporarily download one copy of the materials (information or software) on Tokpulse for personal, non-commercial transitory viewing only.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-black">3. Disclaimer</h2>
            <p className="mt-3 text-muted leading-relaxed">
              The materials on Tokpulse are provided on an 'as is' basis. Tokpulse makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-black">4. Limitations</h2>
            <p className="mt-3 text-muted leading-relaxed">
              In no event shall Tokpulse or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Tokpulse.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-black">5. Modifications</h2>
            <p className="mt-3 text-muted leading-relaxed">
              Tokpulse may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
