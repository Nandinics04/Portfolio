import Link from "next/link";
import {
  Building2,
  Dumbbell,
  ExternalLink,
  FolderKanban,
  Github,
  Mic,
  Search,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { SectionTitle } from "@/components/SectionTitle";
import { portfolio } from "@/content/portfolio";

function Tag({ children }: { children: string }) {
  return (
    <span className="rounded-full border border-border px-3 py-1 text-xs text-muted">
      {children}
    </span>
  );
}

const projectIcons: Record<string, LucideIcon> = {
  practiceroom: Mic,
  verbatim: Search,
  "diagnostic-booking": Stethoscope,
  squatside: Dumbbell,
  connex: Building2,
};

export function Projects() {
  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-5 md:px-8">
        <SectionTitle kicker="Projects" title="Selected systems" icon={FolderKanban} />

        <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
          {portfolio.projects.map((project, index) => {
            const Icon = projectIcons[project.id] ?? FolderKanban;
            const emphasizeDemo = index === 0 && Boolean(project.demoUrl);

            return (
              <article key={project.id} className="card flex min-h-0 flex-col p-5 sm:min-h-[280px] sm:p-6 md:p-8">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface-2 text-red">
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold sm:text-2xl">{project.title}</h3>
                    <p className="text-xs text-muted">{project.period}</p>
                  </div>
                </div>

                <p className="mt-4 break-words font-mono text-xs leading-relaxed text-muted sm:text-sm">
                  {project.pipeline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">{project.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  {project.demoUrl ? (
                    <Link
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={
                        emphasizeDemo
                          ? "inline-flex items-center gap-2 rounded-full border border-red px-5 py-2.5 text-sm font-medium text-red shadow-[0_0_28px_rgba(225,6,0,0.25)] transition hover:bg-red hover:text-white"
                          : "btn-red inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
                      }
                    >
                      <ExternalLink className="size-4" strokeWidth={1.75} />
                      {emphasizeDemo ? "Try Live Demo" : "Live Demo"}
                    </Link>
                  ) : null}
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm text-muted transition hover:border-red hover:text-text"
                    >
                      <Github className="size-4" strokeWidth={1.75} />
                      GitHub
                    </a>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
