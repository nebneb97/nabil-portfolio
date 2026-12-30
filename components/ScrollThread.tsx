"use client";

import { useEffect, useRef } from "react";
import { code } from "@/lib/content";

// A line that weaves down the whole page and draws itself as you scroll, with code flowing along it.
// It takes the section's text colour, so it changes with the page. Settings in THREAD.
const THREAD = {
  swing: 0.38, // how far it swings left and right, as a share of the page width
  bend: 0.95, // height of each curve, as a share of the screen height
  lead: 0.62, // how far down the screen the drawn end sits
  ease: 0.12, // how quickly the drawn end catches up with your scroll
};

// The code that rides along the line: the snippets from the floating card, on one line.
const TEXT = Object.values(code).map((c) => c.replace(/\s+/g, " ")).join("   ·   ") + "   ·   ";

export default function ScrollThread() {
  const svg = useRef<SVGSVGElement>(null);
  const base = useRef<SVGPathElement>(null);
  const drawn = useRef<SVGPathElement>(null);
  const text = useRef<SVGTextPathElement>(null);
  const head = useRef<SVGCircleElement>(null);
  const live = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const host = svg.current?.parentElement;
    if (!svg.current || !live.current || !base.current || !drawn.current || !text.current || !head.current || !host) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let total = 0, at = 0, aim = 0, frame = 0;
    let ys: number[] = [], lens: number[] = [];

    // Build the curve to fit the page: S-bends from below the hero, ending just above the contact
    // section (which is opaque, so the line would vanish behind it), centred to lead into it.
    const build = () => {
      const w = host.clientWidth, h = host.scrollHeight, vh = innerHeight;
      if (!w || !h) return;
      for (const s of [svg.current!, live.current!]) { s.setAttribute("viewBox", `0 0 ${w} ${h}`); s.style.height = `${h}px`; }
      // It finishes just above the start of the contact heading, then hands over to the form.
      const contact = document.getElementById("contact");
      const heading = contact?.querySelector("h2");
      const end = (contact ? contact.offsetTop : h) - 14;
      const endX = heading ? heading.getBoundingClientRect().left - host.getBoundingClientRect().left + 10 : w / 2;
      const mid = w / 2, amp = w * THREAD.swing * (w < 800 ? 0.85 : 1), seg = vh * THREAD.bend;
      let y = vh * 0.82, x = mid, side = 1;
      let d = `M${x} ${y}`;
      while (y < end - 1) {
        const last = end - y <= seg * 1.4;
        const ny = last ? end : y + seg, nx = last ? endX : mid + amp * side;
        d += ` C${x} ${y + (ny - y) * 0.55} ${nx} ${ny - (ny - y) * 0.55} ${nx} ${ny}`;
        x = nx; y = ny; side = -side;
      }
      for (const p of [base.current!, drawn.current!]) p.setAttribute("d", d);
      total = base.current!.getTotalLength();
      drawn.current!.style.strokeDasharray = `${total} ${total}`;
      // Enough code to cover the whole line.
      const per = (w < 800 ? 11 : 12.5) * 0.62;
      text.current!.textContent = TEXT.repeat(Math.ceil(total / per / TEXT.length) + 1);
      // Where each point of the line sits vertically, to match it to the scroll position.
      ys = []; lens = [];
      for (let i = 0; i <= 600; i++) {
        const l = (total * i) / 600;
        ys.push(base.current!.getPointAtLength(l).y);
        lens.push(l);
      }
      aim = target();
      if (still) at = total;
      paint();
    };

    const target = () => {
      const top = host.getBoundingClientRect().top;
      const y = -top + innerHeight * THREAD.lead;
      let i = 0;
      while (i < ys.length - 1 && ys[i + 1] <= y) i++;
      return y <= ys[0] ? 0 : lens[i];
    };

    const paint = () => {
      drawn.current!.style.strokeDashoffset = `${total - at}`;
      const p = base.current!.getPointAtLength(Math.max(0.01, at));
      head.current!.setAttribute("cx", `${p.x}`);
      head.current!.setAttribute("cy", `${p.y}`);
      // Reaching the end: the tip turns green and stays, and the contact form lights up to match.
      const arrived = total > 0 && at >= total - 1;
      head.current!.classList.toggle("done", arrived);
      head.current!.style.opacity = (at > 1 && !still) || arrived ? "1" : "0";
      document.getElementById("contact")?.classList.toggle("arrived", arrived);
    };

    const step = () => {
      frame = 0;
      at += (aim - at) * THREAD.ease;
      if (Math.abs(aim - at) < 0.5) at = aim;
      paint();
      if (at !== aim) frame = requestAnimationFrame(step);
    };
    const onScroll = () => {
      aim = target();
      if (!frame) frame = requestAnimationFrame(step);
    };

    const watch = new ResizeObserver(build);
    watch.observe(host);
    build();
    if (!still) addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(frame); watch.disconnect(); removeEventListener("scroll", onScroll); };
  }, []);

  // Two layers: the still guide line and code (painted once), and the drawn line and tip (the only
  // part that changes while you scroll). Keeping them apart means the code text is never repainted.
  return (
    <>
      <svg ref={svg} className="thread" aria-hidden="true" preserveAspectRatio="none">
        <path ref={base} id="thread-line" className="t-base" />
        <text className="t-code" dy="-7"><textPath ref={text} href="#thread-line" /></text>
      </svg>
      <svg ref={live} className="thread" aria-hidden="true" preserveAspectRatio="none">
        <path ref={drawn} className="t-drawn" />
        <circle ref={head} className="t-head" r="5" />
      </svg>
    </>
  );
}
