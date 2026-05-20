import LabsLockup from "./LabsLockup";

export default function Nav() {
  return (
    <header className="relative z-20 w-full border-b border-white/[0.06]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <LabsLockup />
        <a
          href="https://www.thrivetrm.com"
          target="_blank"
          rel="noreferrer"
          className="mono kicker text-muted hover:text-text transition-colors flex items-center gap-2"
        >
          <span>THRIVETRM.COM</span>
          <span aria-hidden>→</span>
        </a>
      </div>
    </header>
  );
}
