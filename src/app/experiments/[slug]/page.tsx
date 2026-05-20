import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import StatusBadge from "@/components/StatusBadge";
import ReactionBar from "@/components/ReactionBar";
import { experiments, getAdjacent, getExperiment } from "@/lib/experiments";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

export function generateStaticParams() {
  return experiments.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exp = getExperiment(slug);
  if (!exp) return {};
  return {
    title: `${exp.title} · Thrive AI Labs`,
    description: exp.oneLiner,
  };
}

export default async function ExperimentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const experiment = getExperiment(slug);
  if (!experiment) notFound();

  const { default: MDXContent } = await import(`@/content/experiments/${slug}.mdx`);
  const { prev, next } = getAdjacent(slug);

  return (
    <>
      <Nav />
      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="relative z-10 mx-auto max-w-3xl px-6 pt-12 pb-10 md:px-10 md:pt-16">
            <Link
              href="/"
              className="mono kicker text-faint hover:text-text inline-flex items-center gap-2 transition-colors"
            >
              <ArrowLeft className="h-3 w-3" />
              BACK TO LABS
            </Link>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <span className="mono kicker text-faint">{experiment.id}</span>
              <span className="h-1 w-1 rounded-full bg-white/20" aria-hidden />
              {experiment.tryUrl ? (
                <a
                  href={experiment.tryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono kicker inline-flex items-center gap-1.5 rounded-full border border-cyan/40 bg-cyan/10 px-2.5 py-1 text-cyan transition-colors hover:bg-cyan/15"
                >
                  TRY NOW
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ) : (
                <StatusBadge status={experiment.status} />
              )}
            </div>

            <h1 className="mt-6 text-4xl font-medium leading-[1.1] tracking-tight text-text md:text-6xl">
              {experiment.title}
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-muted md:text-xl">
              {experiment.oneLiner}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.06] pt-6">
              <Meta label="OWNER" value={experiment.owner} />
              <Meta label="UPDATED" value={experiment.updated} />
              <Meta label="TAGS" value={experiment.tags.join(" · ")} />
            </div>
          </div>
        </section>

        <article className="relative z-10 mx-auto max-w-3xl px-6 pb-12 md:px-10">
          <div className="prose-labs">
            <MDXContent />
          </div>

          <ReactionBar slug={experiment.slug} />

          <nav className="mt-16 grid grid-cols-1 gap-4 border-t border-white/[0.06] pt-8 md:grid-cols-2">
            {prev ? (
              <Link
                href={`/experiments/${prev.slug}`}
                className="group rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 transition-all hover:border-white/20 hover:bg-white/[0.04]"
              >
                <p className="mono kicker text-faint flex items-center gap-2">
                  <ArrowLeft className="h-3 w-3" /> PREVIOUS
                </p>
                <p className="mt-2 text-text">{prev.title}</p>
              </Link>
            ) : (
              <div />
            )}
            {next ? (
              <Link
                href={`/experiments/${next.slug}`}
                className="group rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 text-right transition-all hover:border-white/20 hover:bg-white/[0.04]"
              >
                <p className="mono kicker text-faint flex items-center justify-end gap-2">
                  NEXT <ArrowRight className="h-3 w-3" />
                </p>
                <p className="mt-2 text-text">{next.title}</p>
              </Link>
            ) : (
              <Link
                href="/"
                className="group rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 text-right transition-all hover:border-white/20 hover:bg-white/[0.04]"
              >
                <p className="mono kicker text-faint flex items-center justify-end gap-2">
                  ALL EXPERIMENTS <ArrowUpRight className="h-3 w-3" />
                </p>
                <p className="mt-2 text-text">Back to the lab</p>
              </Link>
            )}
          </nav>
        </article>
      </main>
      <Footer />
    </>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="mono kicker text-faint">{label}</p>
      <p className="mt-1 text-sm text-text">{value}</p>
    </div>
  );
}
