"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="lost">
      <h1>Oops.</h1>
      <p>Something went wrong on my side. You can try again, or head back to the home page.</p>
      <div>
        <button className="go" type="button" onClick={reset}>Try again</button>
        <Link className="go" href="/">Back to home</Link>
      </div>
    </div>
  );
}
