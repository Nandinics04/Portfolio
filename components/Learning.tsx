import { BookOpen, Bot, BrainCircuit, Code2, Github, type LucideIcon } from "lucide-react";
import { SectionTitle } from "@/components/SectionTitle";
import { portfolio } from "@/content/portfolio";

const learningIcons: Record<string, LucideIcon> = {
  "programming-in-python": Code2,
  "genai-essentials": BrainCircuit,
  "agentic-ai-essentials": Bot,
};

export function Learning() {
  return (
    <section id="learning" className="py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-5 md:px-8">
        <SectionTitle kicker="Learning" title="What I studied and practiced" icon={BookOpen} />

        <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.learning.map((item) => {
            const Icon = learningIcons[item.id] ?? BookOpen;
            return (
              <article key={item.id} className="card flex flex-col p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 items-center justify-center rounded-2xl border border-border bg-surface-2 text-red">
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{item.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border px-3 py-1 text-xs text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={item.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-flex items-center gap-2 pt-6 text-sm text-muted transition hover:text-red"
                >
                  <Github className="size-4" strokeWidth={1.75} />
                  View repository
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
