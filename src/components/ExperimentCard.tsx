"use client";

import Link from "next/link";
import { useRef } from "react";
import type { Experiment } from "@/lib/experiments";
import StatusBadge from "./StatusBadge";
import { ArrowUpRight } from "lucide-react";

const ACCENT_GRADIENT: Record<Experiment["accent"], string> = {
  cobalt:
    "radial-gradient(circle at var(--mx,50%) var(--my,50%), rgba(71,64,237,0.35), transparent 60%)",
  violet:
    "radial-gradient(circle at var(--mx,50%) var(--my,50%), rgba(179,139,249,0.32), transparent 60%)",
  cyan: "radial-gradient(circle at var(--mx,50%) var(--my,50%), rgba(0,201,255,0.32), transparent 60%)",
};

const ACCENT_BORDER: Record<Experiment["accent"], string> = {
  cobalt: "group-hover:border-cobalt/40",
  violet: "group-hover:border-violet/40",
  cyan: "group-hover:border-cyan/40",
};

export default function ExperimentCard({ experiment }: { experiment: Experiment }) {
  const ref = useRef<HTMLAnchorElement>(null);

  function onMouseMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * 100;
    const my = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--mx", `${mx}%`);
    el.style.setProperty("--my", `${my}%`);
  }

  return (
    <Link
      ref={ref}
      href={`/experiments/${experiment.slug}`}
      onMouseMove={onMouseMove}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.14] bg-gradient-to-b from-[#2a2a55] to-[#1c1c3a] p-7 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7),inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.22] hover:shadow-[0_32px_80px_-20px_rgba(0,0,0,0.8),inset_0_1px_0_0_rgba(255,255,255,0.10)] ${ACCENT_BORDER[experiment.accent]}`}
    >
      {/* Cursor-follow glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: ACCENT_GRADIENT[experiment.accent] }}
        aria-hidden
      />

      <div className="relative z-10 flex flex-1 flex-col">
        <div className="flex items-center justify-between">
          <span className="mono kicker text-faint">{experiment.id}</span>
          <StatusBadge status={experiment.status} />
        </div>

        <h3 className="mt-8 text-2xl font-medium leading-tight tracking-tight text-text">
          {experiment.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-muted">{experiment.oneLiner}</p>

        <div className="mt-auto flex items-end justify-between pt-10">
          <div className="flex flex-wrap gap-1.5">
            {experiment.tags.map((tag) => (
              <span
                key={tag}
                className="mono rounded-full border border-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-text transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-white/30">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
