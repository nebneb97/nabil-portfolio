import type { Metadata } from "next";
import Link from "next/link";
import Legal from "@/components/Legal";
import { email } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of use — Nabil Adib",
  description: "The terms for using this portfolio website.",
  alternates: { canonical: "/terms" },
};

const UPDATED = "30 December 2026";

export default function Terms() {
  return (
    <Legal title="Terms of use" updated={UPDATED}>
      <p>These terms apply to your use of nabiladib.vercel.app, the personal portfolio of Nabil Adib. By using the site you agree to them. If you do not agree, please do not use the site.</p>

      <h2>About this site</h2>
      <p>This site presents my work, skills and services. It is for general information only. Nothing on it is an offer or a binding agreement. Any work we do together will be covered by a separate written agreement.</p>

      <h2>Ownership</h2>
      <p>The site&apos;s design, code, text and images belong to me unless stated otherwise. Project names, screenshots and logos belong to their respective owners and are shown only to describe my work. You may view and share links to the site, but you may not copy, republish or sell its content without my written permission.</p>

      <h2>Project examples</h2>
      <p>Some project screens are illustrations, not real data or the live product. Figures such as prices, dates and counts in them are examples only. Some projects belong to past or current employers and clients and are shown with that context.</p>

      <h2>Using the contact form</h2>
      <p>Please do not use the form to send spam, harmful content, or anything unlawful. How I handle what you send is explained in the <Link href="/privacy">privacy notice</Link>.</p>

      <h2>Links to other sites</h2>
      <p>The site links to other websites such as GitHub and LinkedIn. I am not responsible for their content or how they handle your data.</p>

      <h2>No warranty</h2>
      <p>I try to keep the site accurate and available, but it is provided &quot;as is&quot;. I do not guarantee that it will always be available, error-free or up to date.</p>

      <h2>Limitation of liability</h2>
      <p>To the extent permitted by law, I am not liable for any loss or damage arising from your use of the site or from relying on its content.</p>

      <h2>Changes</h2>
      <p>I may update these terms. The date at the top shows the latest version, and continuing to use the site means you accept it.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of Malaysia, and any dispute will be handled by the courts of Malaysia.</p>

      <h2>Contact</h2>
      <p>Questions about these terms: <a href={`mailto:${email}`}>{email}</a>.</p>
    </Legal>
  );
}
