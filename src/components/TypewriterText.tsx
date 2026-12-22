"use client";

import { useEffect, useState } from "react";

const MS_PER_LETTER = 30;

export function TypewriterText({ text }: { text: string }) {
  const [typed, setTyped] = useState(0);
  const done = typed >= text.length;

  useEffect(() => {
    if (done) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setTyped(text.length);
    const id = setTimeout(() => setTyped(typed + 1), MS_PER_LETTER);
    return () => clearTimeout(id);
  }, [typed, done, text]);

  return (
    <span>
      {text.slice(0, typed)}
      <span
        className="inline-block w-2 h-3.5 bg-crimson ml-1 align-middle animate-pulse"
        aria-hidden="true"
      />
      {/* Not typed yet: holds its space and stays readable to screen readers */}
      <span className="opacity-0">{text.slice(typed)}</span>
    </span>
  );
}
