"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Reveal } from "./Motion";
import { TypewriterText } from "./TypewriterText";

export function Hero() {
  const { scrollY } = useScroll();
  const depth = useReducedMotion() ? 0 : 1;
  const portraitY = useTransform(scrollY, [0, 700], [0, 40 * depth]);
  const slashY = useTransform(scrollY, [0, 700], [0, -50 * depth]);

  return (
    <section className="relative pt-12 sm:pt-20 pb-20 sm:pb-28">
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16">
        {/* Left column: narrative & CTAs */}
        <div className="w-full lg:flex-1 space-y-6 sm:space-y-7">
          <Reveal>
            <h1 className="text-[3.25rem] sm:text-8xl leading-none tracking-[0.03em] text-bone font-display uppercase">
              Alexius Seth
              <span className="block text-base sm:text-xl leading-normal text-gold mt-4 tracking-[0.12em] font-mono normal-case">
                <TypewriterText text="Software Engineer" />
              </span>
            </h1>
          </Reveal>

          <p className="text-base sm:text-lg text-ash leading-relaxed max-w-2xl">
            I&apos;m a Computer Science student specializing in backend development and comfortable
            across the full stack. I build web and desktop apps with TypeScript, C#, and Python, and
            I&apos;m quick to learn new tools.
          </p>

          {/* Call-to-action buttons */}
          <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-3 pt-2">
            <motion.a
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="relative inline-flex items-center justify-center gap-2 px-6 py-3 border font-mono text-xs sm:text-sm w-full sm:w-auto text-center strike bg-crimson border-crimson text-bone font-bold hover:!border-gold"
            >
              <span>Explore Projects</span>
              <span aria-hidden="true" className="slash" />
            </motion.a>

            <motion.a
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              href="/alexius-seth-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center justify-center gap-2 px-6 py-3 border font-mono text-xs sm:text-sm w-full sm:w-auto text-center strike bg-ink-soft border-ink-line text-bone font-medium"
            >
              <span>Résumé</span>
              <ExternalLink className="w-3.5 h-3.5" />
              <span aria-hidden="true" className="slash" />
            </motion.a>

            <motion.a
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/alexius-seth"
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center justify-center gap-2 px-6 py-3 border font-mono text-xs sm:text-sm w-full sm:w-auto text-center strike bg-ink-soft border-ink-line text-bone font-medium"
            >
              <span>GitHub Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
              <span aria-hidden="true" className="slash" />
            </motion.a>
          </div>
        </div>

        {/* Right column: portrait with a brush slash behind it */}
        <div className="relative flex-shrink-0 w-52 h-[16.25rem] sm:w-64 sm:h-80 lg:w-80 lg:h-[25rem]">
          <motion.div aria-hidden="true" style={{ y: slashY }} className="absolute inset-0">
            <motion.div
              initial={{ scaleX: 0, rotate: -24 }}
              animate={{ scaleX: 1, rotate: -24 }}
              transition={{ type: "spring", stiffness: 420, damping: 32, delay: 0.35 }}
              className="absolute -inset-x-[30%] top-[34%] origin-left"
            >
              <div className="blade h-20 sm:h-28 bg-crimson" />
              <div className="blade ml-[14%] mt-3 h-2.5 bg-gold" />
            </motion.div>
          </motion.div>
          <motion.div
            style={{ y: portraitY }}
            className="relative h-full border-[3px] border-gold bg-ink-soft shadow-[0_0_0_6px_#0C0C0C,0_0_0_8px_#EFE8DC,0_18px_44px_8px_rgb(0_0_0/0.8)]"
          >
            <Image
              src="/profile.jpg"
              alt="Alexius Seth"
              fill
              priority
              className="object-cover grayscale contrast-125"
              sizes="(max-width: 640px) 208px, (max-width: 1024px) 256px, 320px"
            />
          </motion.div>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-crimson via-gold/60 to-transparent"
      />
    </section>
  );
}
