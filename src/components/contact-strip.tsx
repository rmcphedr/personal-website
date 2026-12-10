import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export function ContactStrip() { return <section className="contact-strip"><div className="shell contact-strip-inner"><div><span className="eyebrow">LET'S TALK</span><h2>Have a workflow<br/><em>worth fixing?</em></h2><p>Tell me what slows your team down. We can decide together where to start.</p></div><Link href="/contact/#book" className="round-arrow" aria-label="Book a call"><ArrowUpRight size={32}/></Link></div></section>; }
