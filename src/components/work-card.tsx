import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { WorkItem } from "@/data/work";
export function WorkCard({ item }: { item: WorkItem }) { return <Link href={'/work/' + item.slug + '/'} className="work-card"><div className="work-card-top"><span className="status-chip">{item.status}</span><ArrowUpRight size={20}/></div><h3>{item.title}</h3><p>{item.summary}</p><div className="tag-list">{item.stack.slice(0,3).map((tech) => <span className="tag" key={tech}>{tech}</span>)}</div><div className="work-card-foot"><span>Result: {item.result}</span><span>Updated {item.updated}</span></div></Link>; }
