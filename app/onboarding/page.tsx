"use client";

import { useState } from "react";
import { AtSign, Loader2, Music2 } from "lucide-react";
import { Button, ButtonLink, Panel } from "@/components/ui";

function normalizeHandle(value: string) {
  return value.trim().replace(/^@+/, "").replace(/[^\w.]/g, "").slice(0, 24);
}

export default function OnboardingPage() {
  const [handle, setHandle] = useState("");
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState("");

  async function startManualScan() {
    const normalizedHandle = normalizeHandle(handle);
    if (!normalizedHandle) {
      setError("Enter a TikTok handle to scan.");
      return;
    }

    setError("");
    setScanning(true);
    const profileResponse = await fetch("/api/tiktok/handle", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ handle: normalizedHandle })
    });
    const profileData = await profileResponse.json();

    await fetch("/api/ai/scan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ handle: `@${normalizedHandle}` })
    });

    window.localStorage.setItem("tokpulse:lastHandle", `@${normalizedHandle}`);
    window.localStorage.setItem("tokpulse:lastProfile", JSON.stringify(profileData.profile));
    window.location.href = "/dashboard";
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-ink bg-radial-pink px-5 py-10 text-white">
      <Panel className="w-full max-w-2xl">
        {!scanning ? (
          <>
            <h1 className="font-display text-4xl font-black">Connect your TikTok</h1>
            <p className="mt-3 text-muted">Use TikTok Login Kit when credentials are configured, or scan a public handle now.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <ButtonLink href="/api/tiktok/oauth" className="h-14 bg-white text-ink">
                <Music2 size={18} /> Login with TikTok
              </ButtonLink>
              <div className="flex h-14 items-center gap-2 rounded-md border border-line bg-ink px-4">
                <AtSign className="text-muted" size={18} />
                <input
                  value={handle}
                  onChange={(event) => setHandle(normalizeHandle(event.target.value))}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") startManualScan();
                  }}
                  className="focus-ring min-w-0 flex-1 bg-transparent text-sm"
                  placeholder="aminacreates"
                  aria-label="TikTok handle"
                />
              </div>
            </div>
            {error ? <p className="mt-3 text-sm font-bold text-pink">{error}</p> : null}
            <Button onClick={startManualScan} className="mt-5 w-full bg-mint text-ink hover:bg-white">
              Analyze public handle
            </Button>
          </>
        ) : (
          <div className="py-16 text-center">
            <div className="mx-auto mb-6 h-16 w-16 rounded-full bg-gradient-to-br from-mint via-violet to-pink p-1">
              <div className="h-full w-full rounded-full bg-surface flex items-center justify-center">
                <Loader2 className="animate-spin text-mint" size={32} />
              </div>
            </div>
            <h1 className="mt-6 font-display text-4xl font-black">Analyzing your account...</h1>
            <p className="mt-3 text-sm text-muted">This usually takes 30-60 seconds. Your Claude AI is running a deep scan of your profile, niche, and trending opportunities.</p>
            <div className="relative mx-auto mt-8 h-3 max-w-md overflow-hidden rounded-full bg-white/10">
              <div className="absolute inset-y-0 w-1/2 animate-scan rounded-full bg-gradient-to-r from-mint via-violet to-pink" />
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4 text-xs">
              <div className="rounded-md bg-white/5 p-3">
                <p className="font-bold text-mint">Profile scan</p>
                <p className="mt-1 text-muted">✓ Complete</p>
              </div>
              <div className="rounded-md bg-white/5 p-3">
                <p className="font-bold text-violet">Niche analysis</p>
                <p className="mt-1 text-muted">In progress...</p>
              </div>
              <div className="rounded-md bg-white/5 p-3">
                <p className="font-bold text-pink">Growth report</p>
                <p className="mt-1 text-muted">Pending...</p>
              </div>
            </div>
          </div>
        )}
      </Panel>
    </main>
  );
}
