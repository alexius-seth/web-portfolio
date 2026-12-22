import Image from "next/image";
import { ExternalLink } from "lucide-react";
import * as motion from "framer-motion/client";
import { ChapterTitle, Reveal } from "./Motion";

function GithubIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

interface Project {
  title: string;
  role?: string;
  tagline: string;
  image: string;
  featured?: boolean;
  githubUrl: string;
  liveUrl?: string;
  highlight: string;
  techStack: string[];
}

const PROJECTS: Project[] = [
  {
    title: "AI-CAMS",
    role: "Lead Developer",
    tagline: "AI-assisted assessment monitoring",
    image: "/projects/ai-cams.webp",
    featured: true,
    githubUrl: "https://github.com/alexius-seth/Thesis---AI-CAMS",
    highlight:
      "I led a 4-person team building this LAN-based proctoring platform. On-device computer vision tracks head pose and gaze, a low-level Win32 keyboard hook locks the kiosk, and a compiler sandbox runs C, Java, and Python submissions with Gemini AI grading.",
    techStack: ["C#", ".NET 8", "OpenCvSharp4", "SQL Server"],
  },
  {
    title: "Talaan",
    tagline: "Offline-first ledger and inventory PWA",
    image: "/projects/talaan.webp",
    githubUrl: "https://github.com/alexius-seth/TalaanPH",
    highlight:
      "Stores immutable double-entry records in integer centavos. Writes land in IndexedDB through Dexie.js first, then an outbox queue syncs them to Neon PostgreSQL.",
    techStack: ["PWA", "Dexie.js", "Neon PostgreSQL", "TypeScript"],
  },
  {
    title: "CaseKo",
    tagline: "Supreme Court case digests",
    image: "/projects/caseko.webp",
    githubUrl: "https://github.com/alexius-seth/case-digest-repo",
    liveUrl: "https://case-digest-repo-pied.vercel.app/",
    highlight:
      "Weighted PostgreSQL full-text search over tsvector and GIN indexes. Row-Level Security isolates each user's data, with Zod validation and RFC 4180 CSV import and export.",
    techStack: ["Next.js", "PostgreSQL FTS", "Supabase RLS", "TypeScript"],
  },
  {
    title: "git-recap",
    tagline: "Offline CLI for daily commit summaries",
    image: "/projects/git-recap.webp",
    githubUrl: "https://github.com/alexius-seth/git-recap",
    highlight:
      "Scans Git repos across multiple directories and groups commits by date. Strips conventional-commit prefixes, parses branch and diff stats, and exports Markdown.",
    techStack: ["Python", "Typer", "Rich", "pytest"],
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28 border-b border-ink-line space-y-12">
      <ChapterTitle>Projects</ChapterTitle>

      {/* Evidence board */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-6 gap-y-10">
        {PROJECTS.map((proj, i) => (
          <Reveal
            key={proj.title}
            delay={i * 0.08}
            className={proj.featured ? "lg:col-span-full" : undefined}
          >
            <motion.article
              whileHover={{ y: -6 }}
              className={`[--sweep:1.2s] strike corner-marks group relative h-full flex flex-col bg-ink-soft border border-ink-line ${
                proj.featured ? "lg:flex-row" : ""
              }`}
            >
              <span aria-hidden="true" className="slash" />
              {/* Pin */}
              <span
                aria-hidden="true"
                className="absolute z-20 left-1/2 -top-2 -ml-2 h-4 w-4 rotate-45 bg-crimson border-2 border-gold"
              />

              <div
                className={`relative aspect-video border-b border-ink-line ${
                  proj.featured ? "lg:w-3/5 lg:border-b-0 lg:border-r" : ""
                }`}
              >
                <Image
                  src={proj.image}
                  alt={`${proj.title} screenshot`}
                  fill
                  unoptimized // Next's resizing and recompression blurs small UI text
                  className="object-cover object-left-top sepia-[.3] brightness-90 group-hover:filter-none"
                />
              </div>

              <div className="flex-1 flex flex-col justify-between gap-6 p-6">
                <div className="space-y-3">
                  <h3 className="text-3xl font-display uppercase tracking-[0.05em] text-bone flex flex-wrap items-center gap-3">
                    {proj.title}
                    {proj.role && (
                      <span className="text-[11px] font-mono px-2 py-1.5 leading-none bg-crimson text-bone normal-case tracking-normal">
                        {proj.role}
                      </span>
                    )}
                  </h3>
                  <p className="text-sm text-gold font-mono">{proj.tagline}</p>
                  <p className="text-sm text-ash leading-relaxed">{proj.highlight}</p>
                </div>

                {/* Tech stack & links */}
                <div className="space-y-4 pt-4 border-t border-ink-line">
                  <div className="flex flex-wrap gap-2">
                    {proj.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-2.5 py-1 bg-ink border border-crimson/60 text-bone"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-ash hover:text-bone"
                    >
                      <GithubIcon />
                      <span>View Repository</span>
                    </a>

                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-gold hover:underline"
                      >
                        <span>Launch App</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
