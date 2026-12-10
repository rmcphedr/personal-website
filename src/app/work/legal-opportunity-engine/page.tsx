import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { legalOpportunityEngine, legalWorkMedia } from "@/data/work";
import { ContactStrip } from "@/components/contact-strip";
import { WorkMediaGallery } from "@/components/work-media-gallery";

export const metadata: Metadata = {
  title: "Legal Opportunity Engine | Work",
  description: "A legal recruiting application designed to find in-house opportunities at target technology companies, qualify employers, identify contacts, and support human review.",
  alternates: { canonical: "/work/legal-opportunity-engine/" },
  openGraph: {
    title: "Legal Opportunity Engine | Ryan McPhedrain",
    description: "From in-house legal job discovery to qualified opportunities and human review.",
    url: "/work/legal-opportunity-engine/",
    images: ["/og.png"],
  },
};

const stages = [
  { number: "01", title: "Find in-house roles", text: "Collect public legal openings from registered sources, then normalize and deduplicate the postings." },
  { number: "02", title: "Qualify the employer", text: "Check legal relevance and assess the company against the client's target technology industries, with reasons visible to the operator." },
  { number: "03", title: "Identify hiring contacts", text: "Use score gates and bounded lookups to find the right people at qualified companies. Exceptions pause for review." },
  { number: "04", title: "Review the opportunity", text: "Bring the role, company evidence, and contact together. Prepare an editable draft for a person to approve; no outreach is sent automatically." },
];

export default function WorkPage() {
  return <>
    <div className="page-wrap consult-page opportunity-case"><div className="shell">
      <header className="consult-page-intro opportunity-intro">
        <Link href="/work/" className="text-link opportunity-back">← All work</Link>
        <span className="eyebrow">FEATURED APPLICATION / FULL-STACK WORKFLOW</span>
        <h1>Legal Opportunity Engine.</h1>
        <p>Helping a legal recruiter extend an established lawyer network into in-house roles at technology companies.</p>
        <div className="opportunity-actions">
          <a href={legalOpportunityEngine.repository} target="_blank" rel="noopener noreferrer" className="button button-primary">View the repository <ArrowUpRight size={18}/></a>
          <a href="#workflow" className="button button-outline">Explore the workflow <ArrowUpRight size={18}/></a>
        </div>
        <p className="opportunity-intro-note">Ready for production · Full-stack application · Human-reviewed outreach</p>
      </header>

      <section className="opportunity-story consult-section nested" aria-labelledby="opportunity-story-title">
        <div><span className="eyebrow">THE BUSINESS OPPORTUNITY</span><h2 id="opportunity-story-title">A strong lawyer network, with a wider market to serve.</h2></div>
        <div><p>The client has relationships with hundreds of lawyer candidates and has placed many lawyers with law firms around the world. Their firm-focused process was missing in-house legal recruiting opportunities at technology companies.</p><p>I designed a pipeline to find those openings, qualify companies in the client’s preferred technology industries, identify relevant hiring contacts, and bring suitable candidates from their existing system into the matching process.</p><p>The working application covers discovery, qualification, contact research, operator review, and editable outreach drafts. Candidate matching with the client’s system is part of the pipeline design, but is not connected in the current application.</p></div>
      </section>

      <section id="workflow" className="opportunity-workflow consult-section nested" aria-labelledby="workflow-title">
        <div className="consult-heading"><span className="eyebrow">THE WORKING APPLICATION</span><h2 id="workflow-title">From public openings to a decision someone can act on.</h2><p>Each gate has a reason, and the operator can see where an opportunity passed or paused.</p></div>
        <figure className="opportunity-figure opportunity-diagram"><a href={legalOpportunityEngine.diagram} target="_blank" rel="noopener noreferrer" aria-label="Open the full-size workflow diagram"><Image src={legalOpportunityEngine.diagram} alt="Workflow diagram from public job discovery through relevance and company scoring, contact discovery, human review, and editable draft preparation" width={1700} height={900} sizes="(max-width: 1440px) 100vw, 1380px" priority/></a><figcaption>The implemented path, from public job sources to an operator-approved draft. No message is sent automatically.</figcaption></figure>
        <div className="opportunity-stages">{stages.map((stage) => <article key={stage.number}><span>{stage.number}</span><h3>{stage.title}</h3><p>{stage.text}</p></article>)}</div>
      </section>

      <section className="opportunity-product consult-section nested" aria-labelledby="product-title">
        <div className="consult-heading"><span className="eyebrow">REAL PRODUCT UI</span><h2 id="product-title">Inside the operator dashboard.</h2><p>Actual interface captures using fictional example opportunities show how an operator evaluates a role and prepares outreach.</p></div>
        <WorkMediaGallery media={legalWorkMedia}/>
      </section>

      <section className="opportunity-close consult-section nested"><div><span className="eyebrow">DESIGN CHOICE</span><h2>Automation the operator can understand.</h2><p>The dashboard explains what the system did and leaves the consequential decision with a person. It can prepare and save an editable outreach draft, but it does not send email or LinkedIn messages.</p></div><div className="opportunity-close-links"><a href={legalOpportunityEngine.repository} target="_blank" rel="noopener noreferrer" className="text-link">Explore the source code <ArrowUpRight size={18}/></a><Link href="/contact/#book" className="text-link">Discuss a similar workflow <ArrowUpRight size={18}/></Link></div></section>
    </div></div>
    <ContactStrip/>
  </>;
}
