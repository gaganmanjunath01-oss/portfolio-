import { Code2, Cpu, Database, Globe } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  web: Globe,
  database: Database,
  focus: Cpu,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Technical Skills
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Core languages, web technologies, databases, and engineering domains I actively build with.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <div
                key={category.id}
                className="flex flex-col rounded-2xl border border-slate-800/90 bg-slate-900/50 p-6 backdrop-blur-md transition-colors duration-150 hover:border-slate-700"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-950/70 text-cyan-400">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-100">
                    {category.title}
                  </h3>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-slate-800 bg-slate-950/75 px-3 py-1.5 font-mono text-xs text-slate-200 sm:text-[13px]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
