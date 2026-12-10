import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContactStrip } from "@/components/contact-strip";
import { baOpportunityEngine, legalOpportunityEngine, seedline } from "@/data/work";

export const metadata: Metadata = {
  title: "Work",
  description: "Explore applications and workflows built for recruiting, funding discovery, and business development.",
  alternates: { canonical: "/work/" },
  openGraph: { title: "Work | Ryan McPhedrain", description: "Applications and workflows built around real business problems.", url: "/work/", images: ["/og.png"] },
};

const projects = [
  {
    href: "/work/legal-opportunity-engine/",
    number: "01",
    name: legalOpportunityEngine.name,
    status: "Ready for production",
    description: "A reviewable pipeline that helps a legal recruiter find in-house roles, qualify technology companies, and identify the right hiring contacts.",
    image: legalOpportunityEngine.evaluationScreenshot,
    alt: "Legal opportunity dashboard with a scored role and supporting evidence",
    caption: "OPPORTUNITY EVALUATION / FICTIONAL EXAMPLE",
    tags: ["Legal recruiting", "Opportunity research", "Human review"],
  },
  {
    href: "/work/ba-opportunity-engine/",
    number: "02",
    name: baOpportunityEngine.name,
    status: "Working prototype",
    description: "An event-led sourcing system for staffing agencies that need to build a local brand ambassador pipeline on short notice.",
    image: baOpportunityEngine.commandCenterScreenshot,
    alt: "BA recruiting event dashboard preview",
    caption: "EVENT COMMAND CENTER / FICTIONAL DEMO DATA",
    tags: ["Event staffing", "Local sourcing", "Reusable networks"],
  },
  {
    href: "/work/seedline/",
    number: "03",
    name: seedline.name,
    status: "Working demo",
    description: "A funding explorer and founder workspace that brings scattered programs together and helps people assess which opportunities deserve their time.",
    image: seedline.videoPoster,
    alt: "Seedline funding recommendations for a fictional founder",
    caption: "FUNDING RECOMMENDATIONS / LOCAL DEMO",
    tags: ["Funding discovery", "Founder matching", "Source evidence"],
  },
] as const;

export default function WorkPage() {
  return <>
    <div className="page-wrap consult-page"><div className="shell">
      <header className="consult-page-intro"><span className="eyebrow">SELECTED WORK</span><h1>Systems built around real opportunities.</h1><p>Each project starts with a specific workflow that could be faster, clearer, and easier for a person to run.</p></header>
      <section className="consult-section nested" aria-label="Case studies">
        <div className="project-grid">{projects.map((project) => <Link className="project-card" href={project.href} key={project.name}>
          <span className="project-card-visual"><Image src={project.image} alt={project.alt} width={1680} height={1050} sizes="(max-width: 800px) 100vw, 50vw"/><span>{project.caption}</span></span>
          <span className="project-card-body"><span className="project-card-top"><span className="eyebrow">CASE STUDY / {project.number}</span><span className="status-chip">{project.status}</span></span><strong>{project.name}</strong><span className="project-card-description">{project.description}</span><span className="project-card-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</span><span className="project-card-link">Explore the case study <ArrowUpRight size={18}/></span></span>
        </Link>)}</div>
      </section>
    </div></div>
    <ContactStrip/>
  </>;
}
