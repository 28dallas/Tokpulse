"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { CompetitorCard } from "@/components/CompetitorCard";
import { Button, Panel } from "@/components/ui";
import type { CompetitorSuggestion } from "@/lib/types";

type SearchResult = {
  competitor: CompetitorSuggestion;
  gap_analysis: {
    summary: string;
    opportunities: string[];
  };
};

export function CompetitorSearch({ initialCompetitors }: { initialCompetitors: CompetitorSuggestion[] }) {
  const [handle, setHandle] = useState("");
  const [result, setResult] = useState<SearchResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function searchCompetitor() {
    const normalized = handle.trim().replace(/^@+/, "");
    if (!normalized) return;
    setIsLoading(true);
    const response = await fetch("/api/competitors/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ handle: normalized })
    });
    setResult((await response.json()) as SearchResult);
    setIsLoading(false);
  }

  return (
    <>
      <Panel className="mt-8">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex h-12 flex-1 items-center gap-3 rounded-md border border-line bg-ink px-4">
            <Search size={18} className="text-muted" />
            <input
              value={handle}
              onChange={(event) => setHandle(event.target.value.replace(/^@+/, ""))}
              onKeyDown={(event) => {
                if (event.key === "Enter") searchCompetitor();
              }}
              className="focus-ring flex-1 bg-transparent text-sm"
              placeholder="competitor"
              aria-label="Competitor TikTok handle"
            />
          </div>
          <Button onClick={searchCompetitor} disabled={isLoading} className="h-12">
            {isLoading ? "Comparing..." : "Compare"}
          </Button>
        </div>
      </Panel>

      {result ? (
        <div className="mt-5 grid gap-5 lg:grid-cols-[380px_1fr]">
          <CompetitorCard competitor={result.competitor} />
          <Panel>
            <h2 className="font-display text-2xl font-black">AI gap analysis</h2>
            <p className="mt-4 text-sm leading-6 text-muted">{result.gap_analysis.summary}</p>
            <div className="mt-5 space-y-3">
              {result.gap_analysis.opportunities.map((item) => (
                <div key={item} className="rounded-md border border-line bg-white/5 p-3 text-sm">
                  {item}
                </div>
              ))}
            </div>
          </Panel>
        </div>
      ) : null}

      <div className="mt-5 grid gap-3">
        {initialCompetitors.map((competitor) => (
          <CompetitorCard key={competitor.handle} competitor={competitor} />
        ))}
      </div>
    </>
  );
}
