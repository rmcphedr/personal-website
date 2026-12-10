export const categories = ["All", "Agents", "Automation", "Applications"] as const;
export type Category = Exclude<(typeof categories)[number], "All">;
export type Status = "In production" | "Pilot" | "In development" | "Research" | "Hackathon";
export type WorkItem = {
  slug: string; published: boolean; title: string; client: string; status: Status; updated: string;
  summary: string; categories: Category[]; problem: string; built: string[]; stack: string[];
  result: string; next: string; worksToday: string[]; reliability?: string[];
};

export const work: WorkItem[] = [
  {
    slug: "ba-lead-discovery", published: true, title: "Lead and source discovery for a staffing team", client: "A brand-ambassador staffing company", status: "In development", updated: "Dec 2026",
    summary: "A pipeline to find, enrich and rank potential clients and sources, with human review before outreach.",
    categories: ["Agents", "Automation"], problem: "Lead research happens across scattered sources. Finding and qualifying useful opportunities by hand is slow and hard to repeat.",
    built: ["Collect candidate sources and leads on a schedule", "Enrich and de-duplicate records in PostgreSQL", "Compare lead-generation strategies", "Present outreach candidates for human approval"],
    stack: ["Python", "FastAPI", "PostgreSQL", "LLMs", "Apify"], reliability: ["Nothing is sent without human approval"],
    result: "Not measured yet.", next: "Validate the pipeline with the team and measure which leads they judge useful.", worksToday: ["Discovery and enrichment pipeline under development", "Review step designed into the outreach flow"],
  },
  {
    slug: "automation-radar", published: true, title: "Automation Radar", client: "Internal product", status: "In development", updated: "Dec 2026",
    summary: "A system for collecting and ranking relevant automation opportunities for human review.", categories: ["Agents", "Automation", "Applications"],
    problem: "Relevant opportunities appear across many sources and become stale quickly. Reading each one manually makes it easy to miss a strong fit.",
    built: ["Collect postings from permitted sources", "De-duplicate and clean the data", "Extract workflow requirements and score fit with reasons", "Review ranked opportunities in a dashboard before applying by hand"],
    stack: ["Next.js", "FastAPI", "PostgreSQL", "LLMs"], reliability: ["Human review before any application"],
    result: "Not measured yet.", next: "Compare ranking with a labelled set of postings and record outcomes by source.", worksToday: ["Opportunity collection and scoring in development"],
  },
  {
    slug: "job-hunter", published: true, title: "Job opportunity scoring", client: "Internal product", status: "In development", updated: "Dec 2026",
    summary: "A weighted model for ranking job postings with the reasoning visible to the person deciding.", categories: ["Agents", "Automation"],
    problem: "Skimming large numbers of postings is slow, and a quick first impression is not always consistent.",
    built: ["Ingest postings", "Assess scope, company, pay, level and fit", "Apply an explicit weighted score", "Show the ranking and reasoning for human review"],
    stack: ["LLMs", "Weighted scoring"], reliability: ["Does not apply to jobs automatically"],
    result: "Not measured yet.", next: "Compare its rankings with a manually labelled sample.", worksToday: ["Scoring model in development"],
  },
  {
    slug: "seedline", published: true, title: "Seedline", client: "Own product · Women in AI hackathon", status: "Hackathon", updated: "Dec 2026",
    summary: "A funding discovery prototype for women entrepreneurs.", categories: ["Agents", "Applications"],
    problem: "Funding programs are scattered, and comparing eligibility by hand takes time.",
    built: ["Store opportunity data in PostgreSQL", "Serve it through FastAPI", "Refresh data with Windmill workflows", "Evaluate fit against a founder profile with LLM assistance", "Present opportunities in a Next.js interface"],
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Windmill", "LLMs"],
    result: "Not measured yet.", next: "Decide whether to continue the prototype and test usefulness with founders.", worksToday: ["Hackathon prototype"],
  },
];

export const publishedWork = work.filter((item) => item.published);
export const getWork = (slug: string) => publishedWork.find((item) => item.slug === slug);
