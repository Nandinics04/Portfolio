import {
  Cloud,
  Code2,
  Database,
  Layers,
  Network,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { SectionTitle } from "@/components/SectionTitle";
import { portfolio } from "@/content/portfolio";

const icons: Record<string, LucideIcon> = {
  code: Code2,
  layers: Layers,
  sparkles: Sparkles,
  cloud: Cloud,
  network: Network,
  database: Database,
};

export function Skills() {
  return (
    <section id="skills" className="py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-5 md:px-8">
        <SectionTitle kicker="Skills" title="What I work with" icon={Sparkles} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.skills.map((group) => {
            const Icon = icons[group.icon] ?? Code2;
            return (
              <article key={group.name} className="card p-4 sm:p-5 md:p-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 items-center justify-center rounded-2xl border border-border bg-surface-2 text-red">
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="text-lg font-semibold">{group.name}</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border bg-surface-2 px-3 py-1 text-xs text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
