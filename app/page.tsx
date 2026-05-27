import { ArrowRight, Brain, LineChart, Megaphone, Sparkles, Zap, Play } from "lucide-react";
import { ButtonLink, Panel } from "@/components/ui";
import { creatorProfile, growthReport } from "@/lib/mock-data";

const features = [
  { icon: Brain, title: "Claude growth scan", text: "Personalized strengths, weak spots, score breakdowns, and next actions." },
  { icon: LineChart, title: "Creator dashboard", text: "Track hooks, hashtags, engagement quality, competitors, and weekly lift." },
  { icon: Megaphone, title: "Ads boost picks", text: "Find the post most worth promoting and open TikTok Ads with tracked UTMs." }
];

const testimonials = [
  {
    name: "Amina Mwangi",
    handle: "@aminacreates",
    quote: "Free scan found my hook problem in 30 seconds. Now I post with way more confidence."
  },
  {
    name: "James Kipchoge",
    handle: "@jkipchoge",
    quote: "The competitor view completely changed how I plan my posting week. Worth the upgrade."
  },
  {
    name: "Zuri Okonkwo",
    handle: "@zuricreates",
    quote: "Boost suggestions saved me so much wasted ad spend. This is a game changer for serious creators."
  }
];

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-ink bg-radial-violet text-white">
      <section className="relative min-h-[92vh] px-5 py-6 sm:px-8">
        <nav className="mx-auto flex max-w-7xl items-center justify-between">
          <span className="font-display text-2xl font-black">Tokpulse</span>
          <div className="flex items-center gap-3">
            <ButtonLink href="/dashboard" variant="secondary">
              Dashboard
            </ButtonLink>
            <ButtonLink href="/pricing" variant="secondary">
              Pricing
            </ButtonLink>
          </div>
        </nav>
        <div className="mx-auto grid max-w-7xl items-center gap-12 py-20 lg:grid-cols-[1fr_480px]">
          <div className="animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-md border border-violet/35 bg-violet/10 px-3 py-2 text-sm font-bold text-violet">
              <Sparkles size={16} /> Best strategy for TikTok creators
            </div>
            <h1 className="font-display text-5xl font-black leading-[1.02] sm:text-7xl lg:text-8xl">Grow Your TikTok With AI</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
              Tokpulse scans your profile, benchmarks your niche, and turns Claude analysis into a sharp weekly growth plan.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/onboarding" className="bg-mint text-ink hover:bg-white">
                Analyze My Account Free <ArrowRight size={18} />
              </ButtonLink>
              <ButtonLink href="/dashboard" variant="secondary">
                View demo dashboard
              </ButtonLink>
            </div>
          </div>
          <div className="glass animate-fade-up rounded-lg p-5 shadow-glow [animation-delay:120ms]">
            <div className="rounded-lg border border-line bg-surface2 p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 overflow-hidden rounded-full">
                    <img src={creatorProfile.avatar} alt={creatorProfile.name} className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{creatorProfile.handle}</p>
                    <p className="text-xs text-muted">{creatorProfile.niche} · {creatorProfile.region}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="rounded-md bg-white/5 px-3 py-1 text-sm font-bold text-mint">{growthReport.overall_score} {" "}<span className="text-xs text-muted">{growthReport.grade}</span></div>
                </div>
              </div>

              <div className="relative mt-4 h-44 rounded-lg overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(108,99,255,.6),rgba(255,61,107,.45))]" />
                <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=900&q=80" alt="preview" className="absolute inset-0 h-full w-full object-cover opacity-90" />
                <a href={`https://www.tiktok.com/${creatorProfile.handle.replace(/^@/, "@")} `} target="_blank" rel="noreferrer" className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-md bg-black/50 px-3 py-1 text-xs text-white">
                  <svg width="14" height="14" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                    <path d="M34 12c0 2-1 4-3 5v10a9 9 0 1 1-9-9v3a6 6 0 1 0 6 6V14c2 0 4-1 6-2v0z" fill="#25F4EE"/>
                    <path d="M34 12c0 2-1 4-3 5v10a9 9 0 1 1-9-9v3a6 6 0 1 0 6 6V14c2 0 4-1 6-2v0z" fill="#FE2C55" opacity="0.6" transform="translate(-2,-2)"/>
                  </svg>
                  TikTok
                </a>
                <button className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 shadow hover:scale-105 transition">
                  <Play size={20} className="text-white" />
                </button>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-1 flex-col gap-2">
                  { ["Open with final look", "Test local product dupe", "Boost primer comparison"].map((item) => (
                    <div key={item} className="flex items-center gap-3 rounded-md bg-white/5 p-3 hover:translate-y-[-2px] transition-transform">
                      <Zap className="text-mint" size={16} />
                      <span className="text-sm font-bold">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex gap-2 sm:mt-0">
                  <a href={`https://www.tiktok.com/${creatorProfile.handle.replace(/^@/, "@")}`} target="_blank" rel="noreferrer" className="rounded-md border border-line bg-ink px-4 py-2 text-sm font-bold hover:bg-white/5">Follow</a>
                  <ButtonLink href="/dashboard" className="rounded-md bg-mint px-4 py-2 text-sm font-bold">View profile</ButtonLink>
                  <ButtonLink href="/onboarding" variant="secondary" className="rounded-md px-4 py-2 text-sm">Analyze</ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <Panel key={feature.title}>
              <feature.icon className="text-pink" size={24} />
              <h2 className="mt-5 font-display text-2xl font-black">{feature.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{feature.text}</p>
            </Panel>
          ))}
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-black">Loved by creators</h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Panel key={testimonial.handle}>
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-mint to-violet flex items-center justify-center font-bold text-lg">
                    {testimonial.handle.slice(1, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold">{testimonial.name}</p>
                    <p className="text-sm text-muted">{testimonial.handle}</p>
                  </div>
                </div>
                <p className="mt-4 text-lg font-bold leading-7">&ldquo;{testimonial.quote}&rdquo;</p>
              </Panel>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
