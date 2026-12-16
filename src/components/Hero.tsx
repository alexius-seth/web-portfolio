import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { TypewriterText } from "./TypewriterText";

export function Hero() {
  return (
    <section className="relative pt-10 sm:pt-12 pb-14 sm:pb-16 border-b border-obsidian-border">
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8 lg:gap-12">
        {/* Left column: narrative & CTAs */}
        <div className="w-full lg:flex-1 space-y-6 sm:space-y-7">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-text font-display uppercase">
            Alexius Seth
            <span className="block text-xl sm:text-2xl font-semibold text-slate-muted mt-1.5 tracking-normal font-sans normal-case">
              <TypewriterText text="Software Engineer" />
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-muted leading-relaxed max-w-2xl">
            I&apos;m a Computer Science student at the University of Luzon, specializing in backend
            development and comfortable across the full stack. I build web and desktop apps with
            TypeScript, C#, and Python, and I&apos;m quick to learn new tools.
          </p>

          {/* Call-to-action buttons */}
          <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-accent-emerald text-obsidian font-mono text-xs sm:text-sm font-bold hover:bg-accent-emerald/90 transition-all shadow-sm shadow-accent-emerald/20 w-full sm:w-auto text-center"
            >
              <span>Explore Projects</span>
            </a>

            <a
              href="/alexius-seth-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-obsidian-surface border border-obsidian-border text-slate-text font-mono text-xs sm:text-sm font-medium hover:border-slate-muted transition-all w-full sm:w-auto text-center"
            >
              <span>Résumé</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href="https://github.com/alexius-seth"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-obsidian-surface border border-obsidian-border text-slate-text font-mono text-xs sm:text-sm font-medium hover:border-slate-muted transition-all w-full sm:w-auto text-center"
            >
              <span>GitHub Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Right column: Styled Circular Profile Photo */}
        <div className="flex justify-center flex-shrink-0">
          <div className="relative w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 aspect-square rounded-full overflow-hidden border border-slate-800 bg-obsidian-surface hover:border-emerald-500/50 hover:shadow-glow transition-all duration-500 group">
            <Image
              src="/profile.jpg"
              alt="Alexius Seth"
              fill
              priority
              className="object-cover object-[center_80%] grayscale group-hover:grayscale-0 transition-all duration-500"
              sizes="(max-width: 640px) 192px, (max-width: 1024px) 256px, 320px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
