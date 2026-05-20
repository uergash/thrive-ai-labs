"use client";

import { useEffect, useState } from "react";
import { getReactions, toggleReaction, type ReactionKey } from "@/lib/reactions";

const REACTIONS: { key: ReactionKey; emoji: string; label: string }[] = [
  { key: "fire", emoji: "🔥", label: "Love it" },
  { key: "mindblown", emoji: "🤯", label: "Mind blown" },
  { key: "thinking", emoji: "🤔", label: "Hmm" },
  { key: "eyes", emoji: "👀", label: "Watching" },
];

export default function ReactionBar({ slug }: { slug: string }) {
  const [counts, setCounts] = useState<Record<ReactionKey, number>>({
    fire: 0,
    mindblown: 0,
    thinking: 0,
    eyes: 0,
  });
  const [active, setActive] = useState<Set<ReactionKey>>(new Set());
  const [bumped, setBumped] = useState<ReactionKey | null>(null);

  useEffect(() => {
    const { counts, mine } = getReactions(slug);
    setCounts(counts);
    setActive(new Set(mine));
  }, [slug]);

  function onClick(key: ReactionKey) {
    const { counts, mine } = toggleReaction(slug, key);
    setCounts(counts);
    setActive(new Set(mine));
    setBumped(key);
    setTimeout(() => setBumped(null), 350);
  }

  return (
    <div className="mt-12 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
      <p className="mono kicker text-faint">REACT</p>
      <div className="mt-4 flex flex-wrap gap-3">
        {REACTIONS.map((r) => {
          const isActive = active.has(r.key);
          const isBumped = bumped === r.key;
          return (
            <button
              key={r.key}
              onClick={() => onClick(r.key)}
              aria-label={r.label}
              className={`group inline-flex items-center gap-2 rounded-full border px-4 py-2 transition-all ${
                isActive
                  ? "border-cyan/40 bg-cyan/10"
                  : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05]"
              } ${isBumped ? "scale-110" : "scale-100"}`}
            >
              <span className="text-lg leading-none transition-transform group-hover:scale-110">
                {r.emoji}
              </span>
              <span
                className={`mono text-xs tabular-nums ${isActive ? "text-cyan" : "text-muted"}`}
              >
                {counts[r.key]}
              </span>
            </button>
          );
        })}
      </div>
      <p className="mt-4 mono text-[10px] uppercase tracking-wider text-faint">
        Reactions are stored locally on your device.
      </p>
    </div>
  );
}
