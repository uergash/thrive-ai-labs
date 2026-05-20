import { pillars } from "@/content/manifesto";

export default function Pillars() {
  return (
    <section className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-12 pb-20 md:px-10 md:pt-16 md:pb-24">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {pillars.map((pillar) => (
          <div
            key={pillar.id}
            className="relative rounded-2xl border border-white/[0.10] bg-white/[0.06] p-8 transition-all hover:border-white/20 hover:bg-white/[0.09]"
          >
            <div className="mono kicker text-cyan">{pillar.id}</div>
            <h3 className="mt-4 text-xl font-medium tracking-tight text-text">{pillar.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{pillar.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
