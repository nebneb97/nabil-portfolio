"use client";

import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import type { Motion } from "@/lib/motion";

const links = [["#work", "Work"], ["#about", "About"], ["#services", "Services"], ["#contact", "Contact"]] as const;

// Full-screen menu for phones.
export default function MenuSheet({ motionRef, onClosed }: { motionRef: RefObject<Motion | null>; onClosed: () => void }) {
  const sheet = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motion = motionRef.current;
    motion?.lock(true);
    sheet.current?.querySelector<HTMLElement>(".shut")?.focus();
    const ctx = gsap.context(() => {
      if (!motion || motion.still) return;
      gsap.fromTo(sheet.current, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "expo.inOut" });
      gsap.from("nav a", { y: 90, autoAlpha: 0, duration: 0.9, stagger: 0.06, ease: "expo.out", delay: 0.4 });
    }, sheet);
    return () => { ctx.revert(); motion?.lock(false); };
  }, [motionRef]);

  function close(to?: string) {
    const motion = motionRef.current;
    if (!motion || motion.still) { onClosed(); if (to) requestAnimationFrame(() => motion?.glide(to)); return; }
    motion.lock(false);
    if (to) motion.glide(to);
    gsap.to(sheet.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.6, ease: "expo.inOut", onComplete: onClosed });
  }

  return (
    <div ref={sheet} id="menu" className="sheet" role="dialog" aria-modal="true" aria-label="Menu" data-lenis-prevent onKeyDown={(e) => { if (e.key === "Escape") close(); }}>
      <button className="shut" type="button" onClick={() => close()}>Close</button>
      <nav>{links.map(([href, label]) => <a key={href} href={href} onClick={(e) => { e.preventDefault(); e.stopPropagation(); close(href); }}>{label}</a>)}</nav>
    </div>
  );
}