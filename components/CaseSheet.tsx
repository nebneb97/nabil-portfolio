"use client";

import { useEffect, useLayoutEffect, useRef, type CSSProperties, type RefObject } from "react";
import gsap from "gsap";
import { projects } from "@/lib/content";
import type { Motion } from "@/lib/motion";
import { Face } from "./Faces";
import { Words } from "./Text";

type Props = {
  index: number;
  motionRef: RefObject<Motion | null>;
  onNext: (i: number) => void;
  onClosed: () => void;
};

const FULL = "inset(0px 0px 0px 0px round 0px)";

// A project page that grows out of the floating screen, and shrinks back into it.
export default function CaseSheet({ index, motionRef, onNext, onClosed }: Props) {
  const sheet = useRef<HTMLDivElement>(null);
  const wash = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const opened = useRef(false);
  const p = projects[index];
  const nextIndex = (index + 1) % projects.length;
  const n = projects[nextIndex];

  // Freeze the page underneath while this is open.
  useEffect(() => {
    const motion = motionRef.current;
    const back = document.activeElement as HTMLElement | null;
    motion?.lock(true);
    return () => { motion?.lock(false); back?.focus?.({ preventScroll: true }); };
  }, [motionRef]);

  useLayoutEffect(() => {
    const el = sheet.current!;
    const motion = motionRef.current;
    const shut = el.querySelector<HTMLElement>(".shut")!;
    el.scrollTop = 0;
    if (!motion || motion.still) { shut.focus(); return; }

    const first = !opened.current;
    const ctx = gsap.context(() => {
      if (first) {
        busy.current = true;
        gsap.fromTo(el, { clipPath: motion.around() }, {
          clipPath: FULL, duration: 1, ease: "expo.inOut",
          onComplete() { opened.current = true; busy.current = false; el.style.clipPath = "none"; shut.focus({ preventScroll: true }); },
        });
        gsap.from(".shot", { scale: 1.25, duration: 1.5, ease: "expo.out", delay: 0.35 });
      } else {
        gsap.set(wash.current, { autoAlpha: 0 });
        gsap.from(".shot", { y: 140, scale: 0.92, autoAlpha: 0, duration: 1.2, ease: "expo.out", delay: 0.1 });
        busy.current = false;
        shut.focus({ preventScroll: true });
      }
      const delay = first ? 0.55 : 0;
      gsap.from("h2 .w > span", { yPercent: 115, duration: 1.1, ease: "expo.out", stagger: 0.06, delay });
      gsap.from(".cols, blockquote", { y: 70, autoAlpha: 0, duration: 1.1, ease: "expo.out", stagger: 0.1, delay: delay + 0.15 });
    }, el);
    return () => ctx.revert();
  }, [index, motionRef]);

  function close() {
    const motion = motionRef.current;
    if (busy.current) return;
    if (!motion || motion.still) return onClosed();
    busy.current = true;
    motion.centre(index); // land back on the project you were reading
    requestAnimationFrame(() => requestAnimationFrame(() => {
      gsap.fromTo(sheet.current, { clipPath: FULL }, { clipPath: motion.around(), duration: 0.85, ease: "expo.inOut", onComplete: onClosed });
      gsap.to(sheet.current, { autoAlpha: 0, duration: 0.2, delay: 0.65 });
    }));
  }

  function next(e: React.MouseEvent<HTMLButtonElement>) {
    if (busy.current) return;
    if (!motionRef.current || motionRef.current.still) return onNext(nextIndex);
    busy.current = true;
    const top = Math.max(0, e.currentTarget.getBoundingClientRect().top);
    gsap.set(wash.current, { autoAlpha: 1, background: n.bg });
    gsap.fromTo(wash.current, { clipPath: `inset(${top}px 0px 0px 0px)` }, {
      clipPath: "inset(0px 0px 0px 0px)", duration: 0.8, ease: "expo.inOut", onComplete: () => onNext(nextIndex),
    });
  }

  return (
    <div
      ref={sheet} id="case" className="sheet" role="dialog" aria-modal="true" aria-label={p.name} data-lenis-prevent
      style={{ background: p.bg, color: p.ink }} onKeyDown={(e) => { if (e.key === "Escape") close(); }}
    >
      <button className="shut" type="button" onClick={close}>Close</button>
      <div className="in">
        <h2><Words key={p.id}>{p.name}</Words></h2>
        <div className="shot"><Face id={p.id} /></div>
        <div className="cols">
          <div>
            <p className="lead">{p.lead}</p>
            {p.sketch && <p className="sketch">The screen above is a sketch. I can show you the real one on a call.</p>}
          </div>
          <div>
            <ul>{p.did.map((d) => <li key={d}>{d}</li>)}</ul>
            <p className="stack">{p.stack}</p>
          </div>
        </div>
        <blockquote>{p.note}</blockquote>
        <button className="on-next" type="button" onClick={next} style={{ background: n.bg, color: n.ink, "--b": n.bg, "--i": n.ink } as CSSProperties}><small>Next project</small><span className="nm">{n.name}</span><i className="arr" aria-hidden="true">→</i></button>
      </div>
      <div ref={wash} className="wash" aria-hidden="true" />
    </div>
  );
}