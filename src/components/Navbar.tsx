"use client";

import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";

export function Navbar() {
  const { scrollYProgress } = useScroll();
  const structure = useSpring(scrollYProgress, { stiffness: 420, damping: 32 });

  return (
    <header className="sticky top-0 z-50 w-full border-b border-ink-line bg-ink">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4 font-mono text-xs sm:text-sm">
        {/* Home link */}
        <a href="#" className="flex items-center gap-2 group">
          <Image src="/icon.svg" alt="" width={24} height={24} unoptimized />
          <span className="text-bone font-semibold group-hover:text-gold">alexius-seth</span>
        </a>

        {/* Monospace Navigation Links */}
        <nav className="flex items-center gap-3 sm:gap-6 font-mono text-xs uppercase sm:tracking-widest text-ash">
          <a href="#projects" className="hover:text-gold">
            Projects
          </a>
          <a href="#skills" className="hover:text-gold">
            Skills
          </a>
          <a href="#contact" className="hover:text-gold">
            Contact
          </a>
        </nav>
      </div>

      {/* Structure bar: page scroll progress, filling from the center */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: structure }}
        className="absolute inset-x-0 -bottom-0.5 h-[3px] bg-gradient-to-r from-crimson via-gold to-crimson"
      />
    </header>
  );
}
