"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface TypewriterTextProps {
  text: string;
  msPerLetter?: number;
}

export function TypewriterText({ text, msPerLetter = 30 }: TypewriterTextProps) {
  const [typed, setTyped] = useState(0);
  const done = typed >= text.length;

  useEffect(() => {
    if (done) return;
    const id = setTimeout(() => setTyped(typed + 1), msPerLetter);
    return () => clearTimeout(id);
  }, [typed, done, msPerLetter]);

  return (
    <span data-typed={done || undefined}>
      {text.slice(0, typed)}
      <motion.span
        className="inline-block w-2 h-3.5 bg-emerald-400 ml-1 align-middle"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
        aria-hidden="true"
      />
      {/* Not typed yet: holds its space and stays readable to screen readers */}
      <span className="opacity-0">{text.slice(typed)}</span>
    </span>
  );
}
