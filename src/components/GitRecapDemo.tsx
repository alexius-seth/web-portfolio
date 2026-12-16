import { TypewriterText } from "./TypewriterText";

// Copied from a real git-recap run (C:/git-recap/assets/screenshot.png)
const DAYS = [
  {
    date: "2026-11-14",
    commits: [
      { hash: "7904093", message: "Resolve terminal highlighting, directory log paths, and test fixture", added: 21, removed: 13 },
      { hash: "a87fed7", message: "Add multi-day recaps, diff stats, journal export, tests, and docs", added: 354, removed: 28 },
    ],
  },
  {
    date: "2026-11-13",
    commits: [
      { hash: "e2bae32", message: "Add commit cleanup, Markdown clipboard export, and multi-path CLI support", added: 138, removed: 16 },
    ],
  },
];

export function GitRecapDemo() {
  return (
    <div className="group mt-12 rounded-lg bg-obsidian-surface border border-obsidian-border p-4 sm:p-6 font-mono text-xs sm:text-sm leading-relaxed">
      <p className="text-slate-text">
        <span className="text-slate-muted select-none">$ </span>
        <TypewriterText text="recap --days 3 --clean --stats" msPerLetter={80} />
      </p>

      <div className="mt-3 text-slate-muted opacity-0 transition-opacity group-has-[[data-typed]]:opacity-100">
        <p className="text-cyan-400">Git Recap: last 3 days (1 active repo)</p>
        <p className="mt-3 text-emerald-400">git-recap</p>
        {DAYS.map((day) => (
          <div key={day.date}>
            <p className="text-cyan-400">{day.date}</p>
            {day.commits.map((commit) => (
              <p key={commit.hash} className="flex gap-3 pl-4">
                <span className="hidden sm:inline">{commit.hash}</span>
                <span className="truncate text-slate-text">{commit.message}</span>
                <span className="whitespace-nowrap">
                  <span className="text-emerald-400">+{commit.added}</span> /{" "}
                  <span className="text-red-400">-{commit.removed}</span>
                </span>
              </p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
