"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChapterTitle, Reveal } from "./Motion";

type FilterId = "ALL" | "SQL SERVER" | "POSTGRESQL" | "MYSQL" | "DESKTOP / CV" | "WEB & PWA";

interface Skill {
  name: string;
  filters: FilterId[];
}

interface Category {
  title: string;
  skills: Skill[];
}

const CATEGORIES: Category[] = [
  {
    title: "Desktop",
    skills: [
      { name: ".NET 8", filters: ["DESKTOP / CV", "SQL SERVER"] },
      { name: "WPF", filters: ["DESKTOP / CV"] },
      { name: "Win32 API", filters: ["DESKTOP / CV"] },
      { name: "OpenCvSharp4", filters: ["DESKTOP / CV"] },
      { name: "DlibDotNet", filters: ["DESKTOP / CV"] },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "SQL Server", filters: ["SQL SERVER"] },
      { name: "PostgreSQL", filters: ["POSTGRESQL"] },
      { name: "MySQL", filters: ["MYSQL"] },
      { name: "EF Core 8", filters: ["SQL SERVER", "POSTGRESQL"] },
      { name: "Prisma ORM", filters: ["POSTGRESQL", "MYSQL"] },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "C#", filters: ["DESKTOP / CV", "SQL SERVER"] },
      { name: "C", filters: ["DESKTOP / CV"] },
      { name: "Python", filters: ["DESKTOP / CV"] },
      { name: "Java", filters: ["DESKTOP / CV"] },
      { name: "PHP", filters: ["MYSQL"] },
      { name: "JavaScript", filters: ["WEB & PWA"] },
      { name: "TypeScript", filters: ["WEB & PWA", "POSTGRESQL"] },
      { name: "Node.js", filters: ["WEB & PWA"] },
    ],
  },
  {
    title: "Web & workflow",
    skills: [
      { name: "HTML5 / CSS3", filters: ["WEB & PWA"] },
      { name: "Next.js", filters: ["WEB & PWA", "POSTGRESQL"] },
      { name: "React", filters: ["WEB & PWA"] },
      { name: "Tailwind CSS", filters: ["WEB & PWA"] },
      { name: "Dexie.js", filters: ["WEB & PWA", "POSTGRESQL"] },
      { name: "QuestPDF", filters: ["DESKTOP / CV", "WEB & PWA"] },
      { name: "Git & GitHub", filters: ["WEB & PWA"] },
      { name: "Agile / SDLC", filters: ["WEB & PWA"] },
    ],
  },
];

const FILTERS: FilterId[] = [
  "ALL",
  "SQL SERVER",
  "POSTGRESQL",
  "MYSQL",
  "DESKTOP / CV",
  "WEB & PWA",
];

const STANCE_SHIFT = { duration: 0.55, ease: "easeOut" } as const;

export function TechMatrix() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("ALL");

  return (
    <section id="skills" className="py-20 sm:py-28 border-b border-ink-line space-y-12">
      <ChapterTitle>Skills</ChapterTitle>

      {/* Stance selector */}
      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <motion.button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              whileTap={{ scale: 0.92 }}
              aria-pressed={isActive}
              className={`relative px-4 py-2 text-xs font-mono font-semibold border whitespace-nowrap ${
                isActive
                  ? "border-crimson text-bone"
                  : "border-ink-line bg-ink-soft text-ash hover:border-gold hover:text-bone"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="stance"
                  transition={STANCE_SHIFT}
                  aria-hidden="true"
                  className="absolute -inset-px bg-crimson border-b-[3px] border-gold"
                />
              )}
              <span className="relative">{filter}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Shrine panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
        {CATEGORIES.map((category, i) => (
          <Reveal key={category.title} delay={(i % 2) * 0.08}>
            <div className="h-full bg-ink-soft border border-ink-line p-5 sm:p-6 space-y-5">
              <h3 className="flex items-center gap-3 font-display uppercase text-2xl text-bone tracking-[0.06em]">
                <span aria-hidden="true" className="h-2.5 w-2.5 rotate-45 bg-gold" />
                {category.title}
                <span aria-hidden="true" className="h-px flex-1 bg-ink-line" />
              </h3>

              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => {
                  const matches =
                    activeFilter === "ALL" || skill.filters.includes(activeFilter);
                  const lit = matches && activeFilter !== "ALL";

                  return (
                    <motion.span
                      key={skill.name}
                      initial={false}
                      animate={{ scale: matches ? 1 : 0.92, opacity: matches ? 1 : 0.25 }}
                      transition={STANCE_SHIFT}
                      className={`font-mono text-xs px-3 py-2 bg-ink border outline outline-1 -outline-offset-4 transition-[color,border-color,outline-color] duration-500 ease-out ${
                        lit
                          ? "border-gold outline-crimson text-gold"
                          : "border-ink-line outline-ink-line text-bone"
                      }`}
                    >
                      {skill.name}
                    </motion.span>
                  );
                })}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
