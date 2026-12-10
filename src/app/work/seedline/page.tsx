import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContactStrip } from "@/components/contact-strip";
import { WorkMediaGallery } from "@/components/work-media-gallery";
import { seedline, seedlineWorkMedia } from "@/data/work";

export const metadata: Metadata = {
  title: "Seedline | Work",
  description: "Seedline brings scattered funding programs into a reviewed catalog and helps founders assess relevant opportunities against their business profile.",
  alternates: { canonical: "/work/seedline/" },
  openGraph: { title: "Seedline | Ryan McPhedrain", description: "A clearer path from scattered funding information to a founder's next step.", url: "/work/seedline/", images: ["/og.png"] },
};

const stages = [
  { number: "01", title: "Bring funding into view", text: "Collect program pages and source-backed leads in one place instead of making founders repeat searches across many sites." },
  { number: "02", title: "Review the facts", text: "Keep program terms, rounds, and eligibility rules tied to their sources. A person verifies the record before it appears in the public explorer." },
  { number: "03", title: "Understand the founder", text: "Build a business profile through a form or focused assistant questions. Suggested answers only become profile facts after the founder confirms them." },
  { number: "04", title: "Make the next step clear", text: "Rank relevant programs, show which recorded criteria match or remain unknown, and let the founder choose what to pursue." },
] as const;

export default function SeedlinePage() {
  return <>
    <div className="page-wrap consult-page opportunity-case"><div className="shell">
      <header className="consult-page-intro opportunity-intro">
        <Link href="/work/" className="text-link opportunity-back">← All work</Link>
        <span className="eyebrow">APPLICATION / FUNDING DISCOVERY</span>
        <h1>Seedline.</h1>
        <p>Helping founders spend less time hunting for funding and more time building the work that funding could make possible.</p>
        <div className="opportunity-actions"><a href={seedline.repository} target="_blank" rel="noopener noreferrer" className="button button-primary">View the repository <ArrowUpRight size={18}/></a><a href="#workflow" className="button button-outline">Explore the workflow <ArrowUpRight size={18}/></a></div>
        <p className="opportunity-intro-note">Working demo · Reviewed funding records · Founder-confirmed profile</p>
      </header>

      <section className="opportunity-story consult-section nested" aria-labelledby="seedline-story-title">
        <div><span className="eyebrow">THE PROBLEM</span><h2 id="seedline-story-title">The right funding can change what gets built.</h2></div>
        <div><p>For an early-stage founder, a grant, loan, or other funding program can make the difference between an idea staying on paper and becoming real. But opportunities are scattered across funder websites, directories, and application pages. Requirements and deadlines can be hard to compare.</p><p>That search takes time from the product, organization, or community the founder actually wants to build. Seedline brings reviewed opportunities into one explorer, then uses a founder’s confirmed business profile to surface relevant programs and explain what still needs checking.</p><p>The aim is a clearer decision: which opportunities are worth pursuing, what information is missing, and what to do next.</p></div>
      </section>

      <section id="workflow" className="opportunity-workflow consult-section nested" aria-labelledby="seedline-workflow-title">
        <div className="consult-heading"><span className="eyebrow">THE WORKFLOW</span><h2 id="seedline-workflow-title">Two streams meet in one useful answer.</h2><p>Reviewed funding facts and founder-confirmed information stay separate until the matching step. The result explains relevance and recorded eligibility checks without promising a funding decision.</p></div>
        <div className="seedline-flow" role="img" aria-label="Funding sources pass through human review into a trusted catalog; founder answers become a confirmed profile; both are compared to produce explained matches and next steps">
          <div><span>FUNDING SIDE</span><strong>Source pages</strong><i>→</i><strong>Human-reviewed catalog</strong></div>
          <div><span>FOUNDER SIDE</span><strong>Business context</strong><i>→</i><strong>Confirmed profile</strong></div>
          <div className="seedline-flow-result"><span>TOGETHER</span><strong>Explained matches &amp; practical next steps</strong></div>
        </div>
        <div className="opportunity-stages">{stages.map((stage) => <article key={stage.number}><span>{stage.number}</span><h3>{stage.title}</h3><p>{stage.text}</p></article>)}</div>
      </section>

      <section className="opportunity-product consult-section nested" aria-labelledby="seedline-product-title">
        <div className="consult-heading"><span className="eyebrow">PRODUCT DEMO</span><h2 id="seedline-product-title">From a long list to a reasoned choice.</h2><p>The explorer, short decision walkthrough, and system map show how funding information is gathered, checked, and connected to a founder’s goals. Captures use a local demo; current program terms should be checked with the funder.</p></div>
        <WorkMediaGallery media={seedlineWorkMedia}/>
      </section>

      <section className="opportunity-close consult-section nested"><div><span className="eyebrow">DESIGN CHOICE</span><h2>Keep the source and the person in view.</h2><p>Seedline separates relevance from eligibility, shows where an answer is unknown, and links recorded requirements back to their sources. A founder confirms suggested profile changes and chooses what to pursue. The demo can help prepare a plan, but it does not apply for funding on anyone’s behalf.</p></div><div className="opportunity-close-links"><a href={seedline.repository} target="_blank" rel="noopener noreferrer" className="text-link">Explore the source code <ArrowUpRight size={18}/></a><Link href="/contact/#book" className="text-link">Discuss a similar workflow <ArrowUpRight size={18}/></Link></div></section>
    </div></div>
    <ContactStrip/>
  </>;
}
