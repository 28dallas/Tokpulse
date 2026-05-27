import { ButtonLink, Panel } from "@/components/ui";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-ink bg-radial-violet px-5 py-12 sm:px-8 text-white">
      <div className="mx-auto max-w-3xl">
        <ButtonLink href="/" variant="secondary" className="mb-8">← Back home</ButtonLink>
        <h1 className="font-display text-4xl font-black">Privacy Policy</h1>
        <p className="mt-4 text-muted">Last updated: May 2026</p>

        <div className="mt-8 space-y-6">
          <section>
            <h2 className="font-display text-2xl font-black">1. Information We Collect</h2>
            <p className="mt-3 text-muted leading-relaxed">
              When you use Tokpulse, we collect information about your TikTok account to provide analysis services, including your profile data, video performance metrics, and niche information. We never store or access your TikTok passwords.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-black">2. How We Use Your Data</h2>
            <p className="mt-3 text-muted leading-relaxed">
              Your data is used solely to generate AI-powered growth insights and competitor analysis. We do not sell, trade, or share your personal information with third parties without your consent.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-black">3. Data Security</h2>
            <p className="mt-3 text-muted leading-relaxed">
              We employ industry-standard security measures to protect your information. However, no method of transmission over the internet is completely secure.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-black">4. Contact Us</h2>
            <p className="mt-3 text-muted leading-relaxed">
              If you have questions about our privacy practices, please contact us at{" "}
              <a href="mailto:privacy@tokpulse.com" className="text-mint hover:underline">
                privacy@tokpulse.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
