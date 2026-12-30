import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export type Motion = {
  still: boolean;
  glide: (to: string) => void;
  lock: (on: boolean) => void;
  nudge: () => void;
  waveMail: () => void;
  around: () => string;
  centre: (project: number) => void;
  destroy: () => void;
};

// ---------- the dials: change these to change the feel ----------
const FEEL = {
  glide: 0.12, // scroll smoothness. Lower = floatier, higher = snappier
  colourFade: 0.9, // seconds for the page colour to change
  rest: 0.08, // how long the screen stays on each stop (0 to 0.45)
  mouseTilt: 9, // degrees the screen leans towards the mouse
  scrollTilt: 0.32, // how much fast scrolling tips the screen
  depth: 260, // how far back the screen flies between stops
  beltSpeed: 1.1, // drift of the giant row of tools
  avatarDepth: 1, // how strongly the avatar layers drift. 0 turns it off, 2 doubles it
};

const $ = <T extends HTMLElement = HTMLElement>(s: string, el: ParentNode = document) => el.querySelector<T>(s)!;
const $$ = <T extends HTMLElement = HTMLElement>(s: string, el: ParentNode = document) => [...el.querySelectorAll<T>(s)];
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/* ---------- decode: letters flicker through random characters, then lock in left to right ----------
   One effect for the big name and the header label, so the two read as a single chain. */
const GLYPHS = "abcdefghijklmnopqrstuvwxyz0123456789#%&*+/<>";
// step: seconds between letters locking in. spin: how long each letter flickers.
// swap: seconds each random character stays up. Keep it gentle (0.12+); faster is hard on the eyes.
const DECODE = { step: 0.09, spin: 0.6, swap: 0.14 };
const running = new WeakSet<HTMLElement>();

// Wraps each letter of an element's text in its own span, so it can flicker separately.
function splitLetters(el: HTMLElement) {
  const text = el.textContent ?? "";
  el.replaceChildren(...[...text].map((c) => {
    const s = document.createElement("span");
    s.className = "ch";
    s.textContent = c;
    return s;
  }));
  return $$(".ch", el);
}

function decode(owner: HTMLElement, chars: HTMLElement[], delay = 0, pace = 1) {
  if (running.has(owner)) return;
  running.add(owner);
  const finals = chars.map((c) => (c.dataset.ch ??= c.textContent ?? ""));
  // Hold each letter's width while it flickers, so the line never wobbles.
  for (const c of chars) { c.style.width = `${c.getBoundingClientRect().width}px`; c.style.textAlign = "center"; }
  const step = DECODE.step * pace, spin = DECODE.spin * pace;
  const clock = { t: 0 };
  let tick = -1;
  gsap.to(clock, {
    t: spin + step * chars.length, duration: spin + step * chars.length, delay, ease: "none",
    onUpdate() {
      // Only change the characters a few times a second, not every frame.
      const now = Math.floor(clock.t / DECODE.swap);
      if (now === tick) return;
      tick = now;
      chars.forEach((c, i) => {
        const f = finals[i];
        if (f.trim() === "" || clock.t >= spin + step * i) { c.textContent = f; return; }
        const g = GLYPHS[(Math.random() * GLYPHS.length) | 0];
        c.textContent = f === f.toUpperCase() ? g.toUpperCase() : g;
      });
    },
    onComplete() {
      chars.forEach((c, i) => { c.textContent = finals[i]; c.style.width = ""; c.style.textAlign = ""; });
      running.delete(owner);
    },
  });
}

export function startMotion(): Motion {
  const root = document.documentElement;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const off = new AbortController(); // removes every listener at once
  const signal = off.signal;
  const slab = $("#slab");
  const docks = $$(".dock");
  let alive = true;

  /* ---------- smooth scrolling ---------- */
  const lenis = still ? null : new Lenis({ lerp: FEEL.glide });
  const raf = (t: number) => lenis?.raf(t * 1000);
  if (lenis) { gsap.ticker.add(raf); gsap.ticker.lagSmoothing(0); }

  const glide = (to: string) => {
    if (lenis) lenis.scrollTo(to === "#top" ? 0 : to, { duration: 1.6, easing: (t) => 1 - (1 - t) ** 4, force: true });
    else $(to).scrollIntoView();
  };
  document.addEventListener("click", (e) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    e.preventDefault();
    glide(link.getAttribute("href")!);
  }, { signal });

  const lock = (on: boolean) => {
    for (const s of ["header", "main", "#rig"]) $(s).inert = on;
    if (on) lenis?.stop(); else lenis?.start();
    if (!lenis) document.body.style.overflow = on ? "hidden" : "";
  };

  /* ---------- the email address always fills the width ---------- */
  const mail = $("#mail");
  const fitMail = () => {
    if (!alive) return;
    const room = mail.parentElement!.clientWidth;
    mail.style.fontSize = "100px";
    mail.style.fontSize = `${(100 * room / mail.scrollWidth * 0.98).toFixed(2)}px`;
  };
  fitMail();
  document.fonts.ready.then(fitMail);
  addEventListener("resize", fitMail, { signal });

  /* ---------- page colour and header label follow the section in view ---------- */
  const zones = $$("[data-bg]");
  // Each section's own text colour, for its faint backdrop. That way the backdrops don't repaint
  // every time the page colour fades between sections.
  for (const z of zones) z.style.setProperty("--sink", z.dataset.ink ?? "");
  const where = $("#where");
  const whereStart = [...where.children];
  let zone: HTMLElement | null = null;
  const follow = () => {
    const line = innerHeight * 0.55;
    const now = zones.find((z) => { const r = z.getBoundingClientRect(); return r.top <= line && r.bottom > line; });
    if (!now || now === zone) return;
    const was = zone;
    zone = now;
    const { bg = "", ink = "", name = "" } = now.dataset;
    if (still || !was) { root.style.setProperty("--bg", bg); root.style.setProperty("--ink", ink); }
    else gsap.to(root, { "--bg": bg, "--ink": ink, duration: FEEL.colourFade, ease: "power2.out", overwrite: "auto" });
    if (was?.dataset.name === name) return;
    const label = document.createElement("span");
    label.textContent = name;
    if (still || !was) { where.replaceChildren(label); return; }
    const old = [...where.children];
    where.append(label);
    decode(label, splitLetters(label), 0.1, 0.6);
    gsap.to(where.children, {
      y: -where.clientHeight * old.length, duration: 0.7, ease: "expo.out", overwrite: true,
      onComplete() { old.forEach((o) => o.remove()); gsap.set(label, { y: 0 }); },
    });
  };
  follow();
  addEventListener("scroll", follow, { passive: true, signal });
  addEventListener("resize", follow, { signal });

  const around = () => {
    const r = slab.getBoundingClientRect();
    return `inset(${Math.max(0, r.top)}px ${Math.max(0, innerWidth - r.right)}px ${Math.max(0, innerHeight - r.bottom)}px ${Math.max(0, r.left)}px round 24px)`;
  };
  const centre = (project: number) => {
    const r = $(`.dock[data-case="${project}"]`).getBoundingClientRect();
    const y = scrollY + r.top + r.height / 2 - innerHeight / 2;
    lenis?.start();
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else scrollTo(0, y);
    lenis?.stop();
    follow();
  };

  if (still) {
    return { still, glide, lock, around, centre, nudge() {}, waveMail() {}, destroy() { alive = false; off.abort(); where.replaceChildren(...whereStart); } };
  }

  /* ---------- the travelling screen ---------- */
  gsap.registerPlugin(ScrollTrigger);
  root.classList.add("live");
  const at = { spin: 0, turn: 0, drop: 0, mx: 0, my: 0, flip: 0 };
  let flipped = -1; // the stop where the card was clicked to its code side, or -1
  const shine = $(".shine", slab);
  const depthLayers = $$("[data-depth]", slab).map((el) => ({ el, d: Number(el.dataset.depth) }));
  const belt = $("#belt");
  let beltHalf = belt.scrollWidth / 2;
  let beltX = 0, speed = 0, last = scrollY, shown = 0;

  const show = (side: "front" | "rear", key = "") => {
    const box = $(`.${side}`, slab);
    if (box.dataset.now === key) return;
    box.dataset.now = key;
    $$("[data-k]", box).forEach((d) => d.classList.toggle("on", d.dataset.k === key));
  };

  // Every stop adds half or full turns, so you pass the code side on each trip.
  let total = 0;
  const stops = docks.map((dock, i) => {
    const side = dock.dataset.side ?? "front";
    if (i) total += side === (docks[i - 1].dataset.side ?? "front") ? 360 : 180;
    return { dock, side, turn: total, tilt: Number(dock.dataset.tilt) };
  });

  const frame = () => {
    const y = scrollY, moved = y - last;
    last = y;
    speed += (clamp(moved, -90, 90) - speed) * 0.12;

    // Which two stops are we between, and how far along?
    const box = stops.map((s) => s.dock.getBoundingClientRect());
    const off = box.map((b) => b.top + b.height / 2 - innerHeight / 2);
    let i = 0;
    while (i < stops.length - 2 && off[i + 1] <= 0) i++;
    const raw = clamp(-off[i] / (off[i + 1] - off[i]), 0, 1);
    const u = clamp((raw - FEEL.rest) / (1 - FEEL.rest * 2), 0, 1);
    const t = u * u * u * (u * (u * 6 - 15) + 10); // eases in and out

    const A = stops[i], B = stops[i + 1], a = box[i], b = box[i + 1];
    shown = t < 0.5 ? i : i + 1;
    if (flipped >= 0 && shown !== flipped) setFlip(false); // scrolled on: face front again
    const facing = stops[shown].side === "rear" ? (shown === i ? B : A) : stops[shown];
    show("front", facing.dock.dataset.front);
    show("rear", (B.side === "rear" || t > 0.5 ? B : A).dock.dataset.rear);

    const w = mix(a.width, b.width, t), h = mix(a.height, b.height, t);
    const flight = Math.sin(t * Math.PI);
    // On phones, and past the job list, swing out to the side so text stays readable.
    const swing = B.dock.dataset.front === "what" ? 0.95 : innerWidth < 800 ? 1 : 0;
    const x = mix(a.left + a.width / 2, b.left + b.width / 2, t) - w / 2 + Math.max(0, flight) ** 0.6 * swing * innerWidth;
    const top = mix(a.top + a.height / 2, b.top + b.height / 2, t) - h / 2 + at.drop;
    const tilt = mix(A.tilt, B.tilt, t);
    const ry = mix(A.turn, B.turn, t) + tilt + at.mx * FEEL.mouseTilt + at.spin + at.turn + at.flip;
    const phone = b.width < b.height * 0.6 ? t : a.width < a.height * 0.6 ? 1 - t : 0;

    slab.style.width = `${w}px`;
    slab.style.height = `${h}px`;
    slab.style.setProperty("--r", `${mix(24, 40, phone)}px`);
    slab.style.transform = `translate3d(${x}px, ${top}px, ${-flight * FEEL.depth}px) rotateX(${at.my * -7 - speed * FEEL.scrollTilt + flight * 10}deg) rotateY(${ry}deg) rotateZ(${tilt * -0.35 + speed * 0.16 - flight * 9}deg)`;
    shine.style.transform = `translateX(${Math.sin(ry * Math.PI / 180) * 90 + at.mx * 20}%)`;

    // Avatar layers drift against the tilt, so the picture has depth inside the card.
    // The card's own turn drives it too, so phones (no mouse) still get the effect.
    const leanX = at.mx + Math.sin(ry * Math.PI / 180) * 0.6, leanY = at.my - speed * 0.01;
    for (const l of depthLayers) l.el.style.transform = `translate3d(${(leanX * l.d * FEEL.avatarDepth).toFixed(2)}px, ${(leanY * l.d * FEEL.avatarDepth * 0.5).toFixed(2)}px, 0)`;

    // The row of tools drifts by itself and runs with your scroll.
    const half = beltHalf;
    beltX = (beltX - FEEL.beltSpeed - moved * 0.55) % half;
    if (beltX > 0) beltX -= half;
    belt.style.transform = `translate3d(${beltX}px, 0, 0)`;
  };
  gsap.ticker.add(frame);
  // Measured on load and resize, not every frame (measuring forces the browser to redo the layout).
  addEventListener("resize", () => { beltHalf = belt.scrollWidth / 2; }, { signal });
  document.fonts.ready.then(() => { beltHalf = belt.scrollWidth / 2; });

  // Click turns the card to its code side; click again (or scroll away) turns it back.
  function setFlip(on: boolean) {
    flipped = on ? shown : -1;
    gsap.to(at, { flip: on ? 180 : 0, duration: 0.9, ease: "back.out(1.3)", overwrite: "auto" });
  }
  // A small, gentle sway when a service is picked (the drawing crossfades meanwhile; see ServiceArt).
  const nudge = () => { gsap.killTweensOf(at, "turn"); gsap.fromTo(at, { turn: -14 }, { turn: 0, duration: 1.2, ease: "elastic.out(1, .55)" }); };
  // Copying the email: the letters wave, and a burst of little code symbols flies out of the address.
  const waveMail = () => {
    gsap.fromTo("#mail i", { y: 0 }, { y: "-.16em", duration: 0.22, stagger: 0.018, yoyo: true, repeat: 1, ease: "sine.inOut" });
    const box = mail.parentElement!, r = mail.getBoundingClientRect(), b = box.getBoundingClientRect();
    for (let i = 0; i < 22; i++) {
      const bit = document.createElement("span");
      bit.className = "burst";
      bit.textContent = "{}</>;✓*#"[i % 9];
      bit.style.left = `${r.left - b.left + r.width * (0.15 + Math.random() * 0.7)}px`;
      bit.style.top = `${r.top - b.top + r.height * 0.45}px`;
      box.appendChild(bit);
      const a = Math.random() * Math.PI * 2, far = 80 + Math.random() * 170;
      gsap.fromTo(bit, { x: 0, y: 0, scale: 0.4, opacity: 1, rotate: 0 }, {
        x: Math.cos(a) * far, y: Math.sin(a) * far - 60, scale: 1, rotate: gsap.utils.random(-120, 120), opacity: 0,
        duration: 1.1 + Math.random() * 0.5, ease: "expo.out", onComplete: () => bit.remove(),
      });
    }
  };

  /* ---------- mouse tilt, flick to spin, label by the cursor ---------- */
  const tip = $("#tip");
  const leanX = gsap.quickTo(at, "mx", { duration: 0.9, ease: "power3" }), leanY = gsap.quickTo(at, "my", { duration: 0.9, ease: "power3" });
  const tipX = gsap.quickTo(tip, "x", { duration: 0.45, ease: "power3" }), tipY = gsap.quickTo(tip, "y", { duration: 0.45, ease: "power3" });
  let grab: { x: number; px: number; v: number; far: number } | null = null;

  addEventListener("pointermove", (e) => {
    const mouse = e.pointerType === "mouse";
    if (mouse) { leanX(e.clientX / innerWidth * 2 - 1); leanY(e.clientY / innerHeight * 2 - 1); tipX(e.clientX + 16); tipY(e.clientY + 16); }
    const over = mouse && (grab || (e.target instanceof Element && e.target.closest("#slab")));
    tip.classList.toggle("on", !!over);
    if (over) tip.textContent = flipped >= 0 ? "Click to flip back" : "Click to flip, drag to spin";
    if (!grab) return;
    grab.v = e.clientX - grab.px;
    grab.px = e.clientX;
    grab.far = Math.max(grab.far, Math.abs(e.clientX - grab.x));
    at.spin = (e.clientX - grab.x) * 0.55;
  }, { signal });
  slab.addEventListener("pointerdown", (e) => {
    gsap.killTweensOf(at, "spin");
    grab = { x: e.clientX, px: e.clientX, v: 0, far: 0 };
    slab.setPointerCapture(e.pointerId);
  }, { signal });
  const letGo = (e: PointerEvent) => {
    if (!grab) return;
    const g = grab;
    grab = null;
    if (g.far < 6 && e.type === "pointerup") {
      setFlip(flipped < 0);
      return;
    }
    const spin = Math.round((at.spin + g.v * 14) / 360) * 360;
    gsap.to(at, { spin, duration: 1.5, ease: "elastic.out(1, .65)", onComplete() { at.spin = 0; } });
  };
  slab.addEventListener("pointerup", letGo, { signal });
  slab.addEventListener("pointercancel", letGo, { signal });

  /* ---------- opening and scroll reveals ---------- */
  const ctx = gsap.context(() => {
    gsap.set(at, { drop: innerHeight, turn: -540 });
    gsap.timeline({ defaults: { ease: "expo.out" } })
      .from(".hero h1 .w > span", { yPercent: 115, duration: 1.3, stagger: 0.055 }, 0.1)
      .to(at, { drop: 0, turn: 0, duration: 2 }, 0.45)
      .from(".hero .say, .hero .cue", { y: 40, autoAlpha: 0, duration: 1.1, stagger: 0.1 }, 1.1)
      .from("header", { y: -70, duration: 1.1 }, 1.1);

    // The name decodes as its letters rise; the header label picks up the chain as the header drops in.
    const name = $(".hero h1"), nameChars = $$(".hero h1 .w > span");
    decode(name, nameChars, 0.1);
    const firstLabel = where.firstElementChild as HTMLElement | null;
    if (firstLabel) decode(firstLabel, splitLetters(firstLabel), 1.45, 0.6);
    // Hovering replays it, but at most once every 8 seconds.
    let replayed = 0;
    name.addEventListener("pointerenter", () => {
      if (performance.now() - replayed < 8000) return;
      replayed = performance.now();
      decode(name, nameChars, 0, 0.8);
    }, { signal });

    const apart = { trigger: ".hero", start: "top top", end: "bottom top", scrub: true };
    gsap.to(".hero h1 b:first-child", { xPercent: -26, ease: "none", scrollTrigger: apart });
    gsap.to(".hero h1 b:last-child", { xPercent: 26, ease: "none", scrollTrigger: { ...apart } });

    $$(".rise").forEach((h) => gsap.from($$(".w > span", h), {
      yPercent: 115, duration: 1.2, ease: "expo.out", stagger: 0.07,
      scrollTrigger: { trigger: h, start: "top 82%", toggleActions: "play none none reverse" },
    }));
    $$(".work .over > p, .work .go").forEach((el) => gsap.from(el, {
      y: 46, opacity: 0, duration: 1.1, ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 98%", toggleActions: "play none none reverse" },
    }));
    gsap.fromTo("#read .w > span", { opacity: 0.16 }, {
      opacity: 1, ease: "none", stagger: 0.1,
      scrollTrigger: { trigger: "#read", start: "top 78%", end: "bottom 52%", scrub: 0.4 },
    });
    gsap.from(".past li", { y: 60, autoAlpha: 0, duration: 1.1, ease: "expo.out", stagger: 0.09, scrollTrigger: { trigger: ".past", start: "top 78%" } });
    gsap.from(".about .more p", { y: 40, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: ".about .more", start: "top 85%" } });
    // Contact section: fields, questions and the closing line rise in as you reach them.
    // The form card slides up, then its fields follow one by one.
    gsap.from(".mail", { y: 70, autoAlpha: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".mail", start: "top 88%" } });
    gsap.from(".mail label, .mail .send", { y: 24, autoAlpha: 0, duration: 0.8, ease: "expo.out", stagger: 0.06, delay: 0.2, scrollTrigger: { trigger: ".mail", start: "top 88%" } });
    gsap.from(".faq h3, .faq details", { y: 40, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: ".faq", start: "top 85%" } });
    gsap.from(".past .go", { y: 40, autoAlpha: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".past .go", start: "top 95%" } });
    gsap.from(".end .over > p", { y: 40, autoAlpha: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".end .over", start: "top 92%" } });
    gsap.fromTo("#mail i", { yPercent: 70, rotate: 9, opacity: 0 }, {
      yPercent: 0, rotate: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.025,
      scrollTrigger: { trigger: "#mail", start: "top 96%" },
    });
  });

  return {
    still, glide, lock, nudge, waveMail, around, centre,
    destroy() {
      alive = false;
      off.abort();
      ctx.revert();
      gsap.killTweensOf([at, tip, root]);
      gsap.ticker.remove(frame);
      gsap.ticker.remove(raf);
      lenis?.destroy();
      where.replaceChildren(...whereStart);
      root.classList.remove("live");
    },
  };
}