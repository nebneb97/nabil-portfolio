"use client";

import { useEffect, useState } from "react";

// "It's 9:41 pm in Malaysia": a personal touch that also tells clients my time zone.
export default function LocalTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-MY", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kuala_Lumpur" });
    const tick = () => setTime(format.format(new Date()).toLowerCase());
    tick();
    const timer = setInterval(tick, 20_000);
    return () => clearInterval(timer);
  }, []);

  // Empty on the server, so the first paint never shows the wrong time.
  return <span className="clock">{time && <>It&apos;s <b>{time}</b> in Malaysia</>}</span>;
}
