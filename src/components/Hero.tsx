import { manifesto } from "@/content/manifesto";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-24 pb-10 md:px-10 md:pt-32 md:pb-12">
        <h1 className="max-w-4xl text-5xl font-medium leading-[1.05] tracking-tight text-text md:text-7xl">
          {manifesto.headline}
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
          {manifesto.body}
        </p>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <a
            href="#experiments"
            className="group inline-flex items-center gap-2 rounded-full bg-cobalt px-6 py-3 text-sm font-medium text-text transition-all hover:bg-cobalt/90 hover:shadow-[0_0_40px_rgba(71,64,237,0.5)]"
          >
            See the experiments
            <span className="transition-transform group-hover:translate-x-0.5" aria-hidden>
              ↓
            </span>
          </a>
          <span className="mono kicker text-faint">
            v0.1 · UPDATED {new Date().toISOString().slice(0, 10)}
          </span>
        </div>
      </div>
    </section>
  );
}
