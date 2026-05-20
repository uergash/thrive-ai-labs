// Experiment registry. Each experiment lives in a .mdx file under
// src/content/experiments/. Frontmatter is mirrored here for use on the
// landing page; the MDX body is loaded dynamically on detail pages.

export type ExperimentStatus = "live" | "in-alpha" | "in-development";
export type ExperimentAccent = "cobalt" | "violet" | "cyan";

export type Experiment = {
  slug: string;
  id: string;
  title: string;
  oneLiner: string;
  status: ExperimentStatus;
  owner: string;
  updated: string;
  tags: string[];
  accent: ExperimentAccent;
  tryUrl?: string;
};

export const experiments: Experiment[] = [
  {
    slug: "business-development",
    id: "EXP-001",
    title: "Business Development Hub",
    oneLiner:
      "One pane of glass for your BD pipeline, confirmations, closes, and account relationships.",
    status: "live",
    owner: "Thrive Product Team",
    updated: "2026-05-19",
    tags: ["Pipeline", "Analytics", "CRM"],
    accent: "cobalt",
    tryUrl: "https://bd.thrive-qa.com/pipeline",
  },
  {
    slug: "thrive-mcp",
    id: "EXP-002",
    title: "Thrive MCP",
    oneLiner:
      "Talk to your Thrive data with Claude. Find candidates, update searches, and create records using natural language.",
    status: "in-alpha",
    owner: "Thrive Product Team",
    updated: "2026-05-19",
    tags: ["MCP", "Claude", "Integrations"],
    accent: "cyan",
  },
  {
    slug: "search-kickoff-agent",
    id: "EXP-003",
    title: "Search Kickoff & Sourcing Agent",
    oneLiner:
      "Turn raw kick-off call notes into a job description, assessment template, pitch sheet, and outreach copy. Let the sourcing agent find relevant candidates automatically.",
    status: "in-development",
    owner: "Thrive Product Team",
    updated: "2026-05-19",
    tags: ["AI Agent", "Sourcing", "Workflow"],
    accent: "violet",
  },
];

export function getExperiment(slug: string): Experiment | undefined {
  return experiments.find((e) => e.slug === slug);
}

export function getAdjacent(slug: string) {
  const idx = experiments.findIndex((e) => e.slug === slug);
  return {
    prev: idx > 0 ? experiments[idx - 1] : null,
    next: idx >= 0 && idx < experiments.length - 1 ? experiments[idx + 1] : null,
  };
}
