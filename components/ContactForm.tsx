"use client";

import { useState, type FormEvent } from "react";
import { services } from "@/lib/content";
import { Roll } from "./Text";

type Status = { kind: "idle" | "sending" | "sent" | "error"; text: string };

// Posts to /api/contact, which validates it and emails it to me.
export default function ContactForm({ asked = "" }: { asked?: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle", text: "" });

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ kind: "sending", text: "Sending..." });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      form.reset();
      setStatus({ kind: "sent", text: "Sent! I'll reply soon." });
    } catch (err) {
      setStatus({ kind: "error", text: err instanceof Error ? err.message : "Something went wrong. Please try again." });
    }
  }

  return (
    <form className="mail" onSubmit={send}>
      <p className="head"><i aria-hidden="true" /> Open to new projects</p>
      <div className="fields">
        <label>First name *<input name="firstName" autoComplete="given-name" required maxLength={100} /></label>
        <label>Last name<input name="lastName" autoComplete="family-name" maxLength={100} /></label>
        <label>Email *<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        <label>Phone<input name="phone" type="tel" autoComplete="tel" maxLength={20} /></label>
        <label className="wide">What do you need?
          {/* key resets the choice whenever "Ask about this" picks a service */}
          <select name="service" key={asked} defaultValue={asked}>
            <option value="">Not sure yet</option>
            {services.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
          </select>
        </label>
        <label className="wide">Message *<textarea name="message" rows={5} required maxLength={5000} placeholder="Tell me a little about your project" /></label>
      </div>
      <div className="send">
        <button type="submit" disabled={status.kind === "sending"}><Roll>Send message</Roll><span aria-hidden="true">→</span></button>
        <p role="status" className={status.kind}>{status.text}</p>
      </div>
      <p className="legal-note">I only use your details to reply to you. See the <a href="/privacy">privacy notice</a>.</p>
    </form>
  );
}
