import type { CSSProperties } from "react";

// Letters that roll upwards on hover. Put it inside a link or button.
export function Roll({ children }: { children: string }) {
  return (
    <>
      <span className="sr-only">{children}</span>
      <span className="roll" aria-hidden="true">
        {[...children].map((letter, i) => (
          <i key={i} style={{ "--n": i } as CSSProperties}>{letter}</i>
        ))}
      </span>
    </>
  );
}

// Splits text into masked words, so each can rise into place.
export function Words({ children }: { children: string }) {
  return children.split(" ").map((word, i) => (
    <span key={i}>
      <span className="w"><span>{word}</span></span>{" "}
    </span>
  ));
}

export function Letters({ children }: { children: string }) {
  return [...children].map((letter, i) => (
    <span key={i} className="w"><span>{letter}</span></span>
  ));
}