"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";

const links = [{ label: "Services", href: "/services/" }, { label: "Work", href: "/work/" }, { label: "Partners", href: "/partners/" }, { label: "About", href: "/about/" }];
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="shell header-inner">
    <Link href="/" className="brand" aria-label="Ryan McPhedrain, home" onClick={() => setOpen(false)}><svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><polygon points="16,1 29,8.5 29,23.5 16,31 3,23.5 3,8.5" fill="none" stroke="currentColor" strokeWidth="1.2"/><polygon points="16,10.5 21,13.25 21,18.75 16,21.5 11,18.75 11,13.25" fill="currentColor"/></svg><span>RYAN MCPHEDRAIN<span className="brand-dot">.</span></span></Link>
    <span className="brand-descriptor">AI AGENTS &amp; AUTOMATION</span>
    <nav className="desktop-nav" aria-label="Primary navigation">{links.map((link) => { const active = pathname.startsWith(link.href); return <Link key={link.href} href={link.href} className={active ? "nav-link active" : "nav-link"} aria-current={active ? "page" : undefined}>{link.label}</Link>; })}</nav>
    <Link href="/contact/#book" className="header-availability">BOOK A CALL <ArrowUpRight size={13}/></Link>
    <button className="menu-button" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X size={23}/> : <Menu size={23}/>}</button>
  </div>{open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{links.map((link) => { const active = pathname.startsWith(link.href); return <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined} onClick={() => setOpen(false)}>{link.label}<ArrowUpRight size={18}/></Link>; })}<Link href="/contact/#book" className="mobile-book" onClick={() => setOpen(false)}>Book a call <ArrowUpRight size={18}/></Link></nav>}</header>;
}
