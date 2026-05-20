import type { ExperimentStatus } from "@/lib/experiments";

const STATUS_CONFIG: Record<
  ExperimentStatus,
  { label: string; dotColor: string; textColor: string; bgColor: string; pulse: boolean }
> = {
  live: {
    label: "LIVE",
    dotColor: "bg-cyan",
    textColor: "text-cyan",
    bgColor: "bg-cyan/10 border-cyan/25",
    pulse: true,
  },
  "in-alpha": {
    label: "IN ALPHA",
    dotColor: "bg-violet",
    textColor: "text-violet",
    bgColor: "bg-violet/10 border-violet/25",
    pulse: false,
  },
  "in-development": {
    label: "IN DEVELOPMENT",
    dotColor: "bg-white/60",
    textColor: "text-muted",
    bgColor: "bg-white/5 border-white/10",
    pulse: false,
  },
};

export default function StatusBadge({ status }: { status: ExperimentStatus }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 mono kicker ${cfg.bgColor} ${cfg.textColor}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${cfg.dotColor} ${cfg.pulse ? "pulse-dot" : ""}`}
        aria-hidden
      />
      {cfg.label}
    </span>
  );
}
