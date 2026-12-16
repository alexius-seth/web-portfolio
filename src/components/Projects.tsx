import Image from "next/image";
import { ExternalLink } from "lucide-react";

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
    githubUrl: "https://github.com/alexius-seth/Thesis---AI-CAMS",
    highlight: "Locks down the keyboard and tracks gaze on-device during assessments.",
    techStack: ["C#", ".NET 8", "OpenCvSharp4", "SQL Server"],
  },
  {
    title: "Talaan",
    tagline: "Offline-first ledger and inventory PWA",
    image: "/projects/talaan.webp",
    githubUrl: "https://github.com/alexius-seth/TalaanPH",
    highlight: "Double-entry accounting that works offline and syncs in the background.",
    techStack: ["PWA", "Dexie.js", "Neon PostgreSQL", "TypeScript"],
  },
  {
    title: "CaseKo",
    tagline: "Supreme Court case digests",
    image: "/projects/caseko.webp",
    githubUrl: "https://github.com/alexius-seth/case-digest-repo",
    liveUrl: "https://case-digest-repo-pied.vercel.app/",
    highlight: "Weighted full-text search, bulk CSV import, and print-ready briefs.",
    techStack: ["Next.js", "PostgreSQL FTS", "Supabase RLS", "TypeScript"],
  },
  {
    title: "git-recap",
    tagline: "Offline CLI for daily commit summaries",
    image: "/projects/git-recap.webp",
    githubUrl: "https://github.com/alexius-seth/git-recap",
    highlight: "Scans local repos and copies a clean Markdown standup to your clipboard.",
    techStack: ["Python", "Typer", "Rich", "pytest"],
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-16 border-b border-obsidian-border space-y-10">
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-text font-display uppercase">
        Projects
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((proj) => (
          <article
            key={proj.title}
            className="group relative overflow-hidden flex flex-col justify-between rounded-lg bg-obsidian-surface border border-obsidian-border hover:border-accent-emerald hover:shadow-glow transition-all duration-300 p-6 gap-5"
          >
            {/* Laser Scanline */}
            <div className="pointer-events-none absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-scanline shadow-[0_0_12px_#10B981]" />

            <div className="relative aspect-video -mx-6 -mt-6 border-b border-obsidian-border">
              <Image
                src={proj.image}
                alt={`${proj.title} screenshot`}
                fill
                unoptimized // Next's resizing and recompression blurs small UI text
                className="object-cover object-left-top"
              />
            </div>

            <div className="space-y-3">
              <h3 className="text-lg sm:text-xl font-bold font-display uppercase tracking-tight text-slate-text flex items-center gap-2">
                {proj.title}
                {proj.role && (
                  <span className="text-[11px] font-mono font-normal px-2 py-0.5 rounded bg-obsidian border border-obsidian-border text-slate-muted normal-case tracking-normal">
                    {proj.role}
                  </span>
                )}
              </h3>
              <p className="text-sm text-slate-text font-mono">{proj.tagline}</p>
              <p className="text-sm text-slate-muted leading-relaxed">{proj.highlight}</p>
            </div>

            {/* Tech stack & links */}
            <div className="space-y-3 pt-3 border-t border-obsidian-border/80">
              <div className="flex flex-wrap gap-2">
                {proj.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-3 py-1 rounded bg-obsidian border border-obsidian-border text-slate-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-1">
                <a
                  href={proj.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-slate-muted hover:text-slate-text transition-colors"
                >
                  <GithubIcon />
                  <span>View Repository</span>
                </a>

                {proj.liveUrl && (
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-accent-emerald hover:underline"
                  >
                    <span>Launch App</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
