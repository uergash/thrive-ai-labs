import LabsLockup from "./LabsLockup";

export default function Footer() {
  return (
    <footer className="relative z-10 mt-32 border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10">
        <LabsLockup />
        <div className="mono text-xs text-faint">
          © {new Date().getFullYear()} Thrive TRM · All rights reserved
        </div>
      </div>
    </footer>
  );
}
