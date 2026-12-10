"use client";

import Image from "next/image";
import { Maximize2, Play, X } from "lucide-react";
import { useRef, useState } from "react";

type WorkMediaItem = {
  kind: "video" | "image";
  title: string;
  label?: string;
  description: string;
  detail: string;
  thumbnail: string;
  src: string;
  alt: string;
};

export function WorkMediaGallery({ media }: { media: readonly WorkMediaItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex === null ? null : media[activeIndex];

  function open(index: number) {
    setActiveIndex(index);
    dialogRef.current?.showModal();
  }

  return <>
    <div className="opportunity-media-grid">
      {media.map((item, index) => <button className="opportunity-media-card" key={item.title} type="button" onClick={() => open(index)} aria-label={`Expand ${item.title.toLowerCase()}`}>
        <span className="opportunity-media-thumb">
          <Image src={item.thumbnail} alt="" width={1680} height={1050} sizes="(max-width: 800px) 100vw, 33vw"/>
          <span className="opportunity-media-icon" aria-hidden="true">{item.kind === "video" ? <Play size={22} fill="currentColor"/> : <Maximize2 size={21}/>}</span>
        </span>
        <span className="opportunity-media-copy"><span className="eyebrow">{item.label ?? (item.kind === "video" ? "VIDEO / 16 SEC" : "PRODUCT SCREEN")}</span><strong>{item.title}</strong><span>{item.description}</span></span>
      </button>)}
    </div>

    <dialog ref={dialogRef} className="opportunity-lightbox" aria-labelledby="opportunity-lightbox-title" onClose={() => setActiveIndex(null)}>
      {active && <>
        <div className="opportunity-lightbox-header"><div><span className="eyebrow">{active.kind === "video" ? "VIDEO WALKTHROUGH" : (active.label ?? "PRODUCT SCREEN")}</span><h3 id="opportunity-lightbox-title">{active.title}</h3></div><form method="dialog"><button type="submit" aria-label="Close expanded media"><X size={22}/></button></form></div>
        <div className="opportunity-lightbox-media">{active.kind === "video" ? <video controls preload="metadata" poster={active.thumbnail} aria-label={active.alt}><source src={active.src} type="video/mp4"/>Your browser does not support this video.</video> : <Image src={active.src} alt={active.alt} width={1680} height={1050} sizes="(max-width: 1400px) 92vw, 1400px"/>}</div>
        <p className="opportunity-lightbox-caption">{active.detail}{active.kind === "image" && <> <a href={active.src} target="_blank" rel="noopener noreferrer">Open original image</a></>}</p>
      </>}
    </dialog>
  </>;
}
