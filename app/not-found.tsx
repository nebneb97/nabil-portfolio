import Link from "next/link";

export default function NotFound() {
  return (
    <div className="lost">
      <h1>Lost.</h1>
      <p>This page doesn&apos;t exist. It might have moved, or the link might be wrong.</p>
      <div>
        <Link className="go" href="/">Back to home</Link>
        <Link className="go" href="/#work">See my work</Link>
      </div>
    </div>
  );
}
