import { experiments } from "@/lib/experiments";
import ExperimentCard from "./ExperimentCard";

export default function ExperimentGrid() {
  return (
    <section className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="mono kicker text-cyan">EXPERIMENTS</p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-text md:text-4xl">
            What we're building right now.
          </h2>
        </div>
        <p className="mono text-xs text-faint hidden md:block">
          {String(experiments.length).padStart(2, "0")} ACTIVE
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {experiments.map((exp) => (
          <ExperimentCard key={exp.slug} experiment={exp} />
        ))}
      </div>
    </section>
  );
}
