import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContactStrip } from "@/components/contact-strip";

export const metadata: Metadata = {
  title: "About",
  description: "Ryan McPhedrain's path from neuroscience and research workflows to practical AI tools designed around how people work and live.",
  alternates: { canonical: "/about/" },
  openGraph: { title: "About | Ryan McPhedrain", description: "From building AI workflows for my own research to building them for others.", url: "/about/", images: ["/og.png"] },
};

export default function AboutPage() {
  return <>
    <div className="page-wrap consult-page"><div className="shell">
      <header className="consult-page-intro"><span className="eyebrow">ABOUT RYAN</span><h1>I build reliable AI systems for complex work.</h1><p>I’m Ryan McPhedrain. My PhD in neuroscience and postdoctoral research at Mila taught me to work carefully with messy information, test assumptions, and make decisions explainable. I now apply that discipline to AI agents and automations teams can use in practice.</p></header>
      <div className="about-new">
        <div className="portrait-placeholder portrait-photo-frame"><Image src="/ryan-mcphedrain-portrait.jpg" alt="Portrait of Ryan McPhedrain" width={461} height={567} className="portrait-photo" sizes="(max-width: 620px) 100vw, 40vw"/><span className="portrait-label">RYAN MCPHEDRAIN</span></div>
        <div><span className="eyebrow">HOW I THINK ABOUT TOOLS</span><h2>Ease of use is a design principle.</h2>
          <p>My neuroscience background informs how I design and implement tools using behavioural science principles. I consider how people make decisions, learn a workflow, and know when to trust an output. Clear choices, useful feedback, and a visible path for human review matter as much as technical capability.</p>
          <p>The best tool is the one people can understand and use confidently in their day, even when a more complex system is possible.</p>
          <p>Outside work, I love hiking, rock climbing, literature, music, and connecting with people and community. Those experiences give life meaning for me. I want AI to free up time and attention for the work, relationships, and experiences people care about.</p>
        </div>
      </div>
      <section className="consult-section nested about-origin"><span className="eyebrow">THE PATH INTO THIS WORK</span><h2>I built the systems I needed, then started building them for others.</h2>
        <p>I earned a PhD in neuroscience at McGill University, then worked as a postdoctoral researcher at Mila and McGill. The work called for careful analysis, clear thinking, and a lot of coordination.</p>
        <p>I started using AI agents to collect and synthesize findings in my research domain. I built CI/CD workflows to check and test the code I use for data analysis, and used agents and automations to help manage several projects at once.</p>
        <p>After seeing how useful these systems were in my own work, I began sharing them and developing workflows for colleagues and friends. That led me to build AI agents and automations for other teams.</p>
        <Link href="/contact/#book" className="text-link">Talk about your workflow <ArrowUpRight size={17}/></Link>
      </section>
      <section className="consult-section nested"><span className="eyebrow">HOW I WORK</span><h2>Three useful habits.</h2><div className="consult-grid three"><div className="consult-card"><h3>Define success first</h3><p>Agree on a test using examples from the real workflow.</p></div><div className="consult-card"><h3>Keep people in the loop</h3><p>Use human review where an incorrect output could cost time or money.</p></div><div className="consult-card"><h3>Leave you with something you own</h3><p>Build in your accounts and explain how the system works.</p></div></div></section>
      <section id="research" className="consult-section nested research-block"><span className="eyebrow">RESEARCH BACKGROUND</span><h2>Brain connectivity research.</h2><p>My neuroscience work examined functional connectivity and hemispheric asymmetry in fMRI data, using computational and statistical methods to study brain networks.</p></section>
      <section className="consult-section nested"><span className="eyebrow">BUILT IN PRACTICE</span><h2>See the application behind the approach.</h2><p className="section-lede">Legal Opportunity Engine brings public-source discovery, explainable decisions, and a human-reviewed workflow into one operator dashboard.</p><Link href="/work/legal-opportunity-engine/" className="text-link">Explore Legal Opportunity Engine <ArrowUpRight size={17}/></Link></section>
    </div></div>
    <ContactStrip/>
  </>;
}
