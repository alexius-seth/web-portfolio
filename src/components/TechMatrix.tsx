"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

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

export function TechMatrix() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("ALL");

  return (
    <section id="skills" className="py-16 border-b border-obsidian-border space-y-10">
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-text font-display uppercase">
        Skills
      </h2>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 font-mono text-xs overflow-x-auto pb-2 sm:pb-0">
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={isActive}
              className={`px-3 py-1.5 rounded text-xs font-mono transition-all border whitespace-nowrap ${
                isActive
                  ? "bg-accent-emerald text-obsidian border-accent-emerald font-bold shadow-glow"
                  : "bg-obsidian-surface text-slate-muted border-obsidian-border hover:border-slate-muted hover:text-slate-text"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* 4-Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
        {CATEGORIES.map((category) => (
          <div
            key={category.title}
            className="rounded-lg bg-obsidian-surface border border-obsidian-border p-5 flex flex-col justify-start space-y-3"
          >
            <h3 className="pb-3 border-b border-obsidian-border/80 font-display font-bold uppercase text-base text-slate-text tracking-tight">
              {category.title}
            </h3>

            {/* Badges with Framer Motion Layout Transitions */}
            <div className="flex flex-wrap gap-2 pt-1">
              <AnimatePresence mode="popLayout">
                {category.skills.map((skill) => {
                  const matches =
                    activeFilter === "ALL" || skill.filters.includes(activeFilter);

                  return (
                    <motion.span
                      key={skill.name}
                      layout
                      initial={false}
                      animate={{
                        scale: matches ? 1 : 0.95,
                        opacity: matches ? 1 : 0.2,
                        borderColor: matches
                          ? activeFilter === "ALL"
                            ? "#334155"
                            : "#10B981"
                          : "#0f172a",
                      }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                      className={`font-mono text-xs px-3 py-1.5 rounded border ${
                        matches
                          ? activeFilter === "ALL"
                            ? "bg-obsidian text-slate-text"
                            : "bg-obsidian text-accent-emerald shadow-glow font-medium"
                          : "bg-obsidian/40 text-slate-600 select-none"
                      }`}
                    >
                      {skill.name}
                    </motion.span>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
