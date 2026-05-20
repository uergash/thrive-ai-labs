import Link from "next/link";
import ThriveLogo from "./ThriveLogo";

export default function LabsLockup() {
  return (
    <Link href="/" className="group inline-flex items-center gap-3">
      <ThriveLogo className="h-11 w-auto" />
      <span className="h-7 w-px bg-white/20" aria-hidden />
      <span className="mono kicker text-cyan flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan pulse-dot" aria-hidden />
        AI LABS
      </span>
    </Link>
  );
}
