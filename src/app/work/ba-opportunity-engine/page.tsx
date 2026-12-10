import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContactStrip } from "@/components/contact-strip";
import { WorkMediaGallery } from "@/components/work-media-gallery";
import { baOpportunityEngine, baWorkMedia } from "@/data/work";

export const metadata: Metadata = {
  title: "BA Opportunity Engine | Work",
  description: "An event-led brand ambassador sourcing prototype built to help staffing teams explore local recruiting routes when the deadline is tight.",
  alternates: { canonical: "/work/ba-opportunity-engine/" },
  openGraph: { title: "BA Opportunity Engine | Ryan McPhedrain", description: "From an urgent staffing gap to a reviewable local sourcing plan.", url: "/work/ba-opportunity-engine/", images: ["/og.png"] },
};

const stages = [
  { number: "01", title: "Start with the event", text: "Turn a staffing brief into structured demand: location, date, roles, headcount, and the gap after confirmed staff are counted." },
  { number: "02", title: "Explore local routes", text: "Plan searches across university communities, event networks, gig and BA channels, and audiences relevant to the event. Several routes reduce dependence on one network." },
  { number: "03", title: "Keep useful evidence", text: "Organize source pages, discovery runs, possible leads, and the reasons each one surfaced so a local network can be reused for a later event." },
  { number: "04", title: "Put a person in control", text: "Show the staffing gap, candidate evidence, search activity, and spend together. A recruiter reviews suitability and decides who to contact." },
] as const;

export default function BaOpportunityEnginePage() {
  return <>
    <div className="page-wrap consult-page opportunity-case"><div className="shell">
      <header className="consult-page-intro opportunity-intro">
        <Link href="/work/" className="text-link opportunity-back">← All work</Link>
        <span className="eyebrow">APPLICATION / EVENT STAFFING</span>
        <h1>BA Opportunity Engine.</h1>
        <p>Helping staffing teams find a way into an unfamiliar local market when a brand ambassador brief arrives with little notice.</p>
        <div className="opportunity-actions"><a href={baOpportunityEngine.repository} target="_blank" rel="noopener noreferrer" className="button button-primary">View the repository <ArrowUpRight size={18}/></a><a href="#workflow" className="button button-outline">Explore the workflow <ArrowUpRight size={18}/></a></div>
        <p className="opportunity-intro-note">Working prototype · Event-led sourcing · Human-reviewed leads</p>
      </header>

      <section className="opportunity-story consult-section nested" aria-labelledby="ba-story-title">
        <div><span className="eyebrow">THE BUSINESS OPPORTUNITY</span><h2 id="ba-story-title">An urgent brief, without a local roster.</h2></div>
        <div><p>Brand ambassador jobs can appear with very little lead time. If an agency has no connections in that city, finding people who are local, relevant, and available becomes a manual race. A missed staffing deadline can mean a missed client opportunity.</p><p>I worked with an industry professional who had been paid about $40 per person to staff events. We mapped the repetitive sourcing work behind that fee and designed a system that could do much of the research at a fraction of the manual cost, while keeping the recruiter responsible for the final decision.</p><p>The result is an event-led sourcing prototype: it calculates the staffing gap, models reusable local networks, and gives an operator a place to inspect potential leads and their evidence.</p></div>
      </section>

      <section id="workflow" className="opportunity-workflow consult-section nested" aria-labelledby="ba-workflow-title">
        <div className="consult-heading"><span className="eyebrow">THE WORKFLOW</span><h2 id="ba-workflow-title">One brief. Several ways into the market.</h2><p>The engine starts with demand and a staffing gap. Its sourcing design looks across several local channels in parallel, keeps useful sources for the next event, and presents findings for human review.</p></div>
        <div className="ba-flow" role="img" aria-label="Event brief leads to staffing gap, multiple local sourcing routes, source and lead evidence, then recruiter review">
          <div className="ba-flow-start"><span>01 / EVENT BRIEF</span><strong>Where, when, and how many people?</strong></div>
          <div className="ba-flow-branches"><div><span>02 / LOCAL ROUTES</span><strong>University communities</strong></div><div><span>02 / LOCAL ROUTES</span><strong>Events and entertainment</strong></div><div><span>02 / LOCAL ROUTES</span><strong>Gig and BA channels</strong></div><div><span>02 / LOCAL ROUTES</span><strong>Relevant affinity groups</strong></div></div>
          <div className="ba-flow-end"><div><span>03 / EVIDENCE</span><strong>Sources, leads, and search history</strong></div><div><span>04 / HUMAN DECISION</span><strong>Recruiter reviews fit and outreach</strong></div></div>
        </div>
        <div className="opportunity-stages">{stages.map((stage) => <article key={stage.number}><span>{stage.number}</span><h3>{stage.title}</h3><p>{stage.text}</p></article>)}</div>
      </section>

      <section className="opportunity-product consult-section nested" aria-labelledby="ba-product-title">
        <div className="consult-heading"><span className="eyebrow">OPERATOR DASHBOARD PREVIEW</span><h2 id="ba-product-title">A place to act on the search.</h2><p>These are captures of the working dashboard preview with fictional events, sources, and people. The interface illustrates the intended operator flow; live multi-channel discovery and automatic outreach are not connected.</p></div>
        <WorkMediaGallery media={baWorkMedia}/>
      </section>

      <section className="opportunity-close consult-section nested"><div><span className="eyebrow">CURRENT STAGE</span><h2>From proof of concept toward a live run.</h2><p>The repository includes the demand and staffing-gap foundation, a mock university-discovery run, and a separate Instagram post drafting and approval path. The dashboard is a local prototype with sample records. Connecting real discovery providers, persistent storage, and the dashboard is the next step before measuring live staffing outcomes or cost savings.</p></div><div className="opportunity-close-links"><a href={baOpportunityEngine.repository} target="_blank" rel="noopener noreferrer" className="text-link">Explore the source code <ArrowUpRight size={18}/></a><Link href="/contact/#book" className="text-link">Discuss a similar workflow <ArrowUpRight size={18}/></Link></div></section>
    </div></div>
    <ContactStrip/>
  </>;
}
