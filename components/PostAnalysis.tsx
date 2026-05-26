import { MessageCircle, Share2, ThumbsUp } from "lucide-react";
import { Badge } from "@/components/ui";
import { compactNumber } from "@/lib/utils";
import type { VideoAnalysis } from "@/lib/types";

export function PostAnalysis({ post }: { post: VideoAnalysis }) {
  return (
    <article className="rounded-lg border border-line bg-white/[0.03] p-4">
      <div className="flex items-start justify-between gap-3">
        <p className="font-bold">{post.caption}</p>
        <Badge className="border-mint/30 bg-mint/10 text-mint">{post.grade}</Badge>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-2 text-sm">
        <span className="rounded-md bg-white/5 p-2">{compactNumber(post.views)} views</span>
        <span className="flex items-center gap-1 rounded-md bg-white/5 p-2">
          <ThumbsUp size={14} /> {compactNumber(post.likes)}
        </span>
        <span className="flex items-center gap-1 rounded-md bg-white/5 p-2">
          <MessageCircle size={14} /> {compactNumber(post.comments)}
        </span>
        <span className="flex items-center gap-1 rounded-md bg-white/5 p-2">
          <Share2 size={14} /> {compactNumber(post.shares)}
        </span>
      </div>
      <div className="mt-4 h-2 rounded-full bg-white/8">
        <div className="h-2 rounded-full bg-mint" style={{ width: `${post.ai_score}%` }} />
      </div>
    </article>
  );
}
