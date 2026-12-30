import Link from "next/link";
import type { ReactNode } from "react";

// Shared frame for the privacy notice and the terms: a plain, readable page outside the scrolling site.
export default function Legal({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <article className="legal">
      <Link className="back" href="/">← Back to the site</Link>
      <h1>{title}</h1>
      <p className="updated">Last updated: {updated}</p>
      {children}
      <footer>
        <Link href="/privacy">Privacy notice</Link>
        <Link href="/terms">Terms of use</Link>
        <Link href="/">Home</Link>
      </footer>
    </article>
  );
}
