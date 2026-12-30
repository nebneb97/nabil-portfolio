"use client";

import { useEffect, useRef, useState } from "react";
import { email, services } from "@/lib/content";
import { startMotion, type Motion } from "@/lib/motion";
import { countVisit } from "@/lib/visits";
import CaseSheet from "./CaseSheet";
import { Slab } from "./Faces";
import MenuSheet from "./MenuSheet";
import ScrollThread from "./ScrollThread";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Header from "./sections/Header";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import Work from "./sections/Work";

// Holds the page's state and starts the motion engine. Each section lives in components/sections.
export default function Site() {
  const motionRef = useRef<Motion | null>(null);
  const [openCase, setOpenCase] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [service, setService] = useState(0);
  const [mailNote, setMailNote] = useState("Tap the address to copy it");
  const [asked, setAsked] = useState(""); // service picked with "Ask about this", pre-filled in the form
  const [visitors, setVisitors] = useState<number | null>(null);

  useEffect(() => { countVisit().then(setVisitors); }, []);

  useEffect(() => {
    const motion = startMotion();
    motionRef.current = motion;
    return () => { motion.destroy(); motionRef.current = null; };
  }, []);

  function pickService(i: number) {
    if (i === service) return;
    setService(i);
    motionRef.current?.nudge();
  }

  async function copyMail() {
    try {
      await navigator.clipboard.writeText(email);
      setMailNote("Copied. Talk soon.");
    } catch {
      setMailNote("Copying is blocked here, but the Email link works.");
    }
    motionRef.current?.waveMail();
  }

  return (
    <>
      <Header onMenu={() => setMenuOpen(true)} />
      <Slab service={services[service].screen} visitors={visitors} />
      <div id="tip" aria-hidden="true">Open</div>

      {/* data-bg, data-ink and data-name on each section tell the page which colours and label to use. */}
      <main>
        <ScrollThread />
        <Hero />
        <Work onOpen={setOpenCase} />
        <About />
        <Services current={service} onPick={pickService} onAsk={setAsked} />
        <Contact mailNote={mailNote} onCopy={copyMail} asked={asked} visitors={visitors} />
      </main>

      {openCase !== null && (
        <CaseSheet index={openCase} motionRef={motionRef} onNext={setOpenCase} onClosed={() => setOpenCase(null)} />
      )}
      {menuOpen && <MenuSheet motionRef={motionRef} onClosed={() => setMenuOpen(false)} />}
    </>
  );
}
