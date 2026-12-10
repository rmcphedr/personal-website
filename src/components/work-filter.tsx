"use client";
import { useState } from "react";
import { categories, publishedWork, type Category } from "@/data/work";
import { WorkCard } from "./work-card";
export function WorkFilter() { const [active, setActive] = useState<(typeof categories)[number]>("All"); const visible = active === "All" ? publishedWork : publishedWork.filter((item) => item.categories.includes(active as Category)); return <><div className="filter-bar" role="group" aria-label="Filter work by category"><div className="filter-buttons">{categories.map((category) => <button key={category} type="button" className={active === category ? "filter-button selected" : "filter-button"} aria-pressed={active === category} onClick={() => setActive(category)}>{category}</button>)}</div><span className="filter-count">SHOWING {visible.length} / {publishedWork.length}</span></div><div className="work-grid">{visible.map((item) => <WorkCard item={item} key={item.slug}/>)}</div></>; }
