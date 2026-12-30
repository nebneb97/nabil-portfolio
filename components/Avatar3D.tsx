"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// The 3D you. three.js loads separately after the page, so it never slows the first paint.
// Inside the floating screen it animates; the copy in the page is only seen when motion is off,
// so that one draws a single still frame.
export default function Avatar3D({ inSlab }: { inSlab: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (inSlab === still) return;
    let stop: (() => void) | null = null;
    let cancelled = false;
    import("@/lib/avatar")
      .then(({ mountAvatar }) => {
        if (cancelled || !host.current) return;
        stop = mountAvatar(host.current, { animate: !still, onReady: () => setState("ready") });
        if (!stop) setState("failed");
      })
      .catch(() => setState("failed"));
    return () => { cancelled = true; stop?.(); };
  }, [inSlab]);

  if (state === "failed") {
    return <Image className="layer" src="/img/nabil-cutout.webp" alt="Nabil Adib" width={356} height={427} draggable={false} />;
  }
  return <div ref={host} className={state === "ready" ? "avatar ready" : "avatar"} role="img" aria-label="3D avatar of Nabil Adib" />;
}
