import {
  Award,
  Boxes,
  BriefcaseBusiness,
  Code2,
  Database,
  Globe2,
  Languages,
  Network,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionTitle } from "@/components/SectionTitle";
import { portfolio } from "@/content/portfolio";

const highlightIcons: Record<string, LucideIcon> = {
  "25+ REST APIs": Network,
  "MongoDB → MySQL": Database,
  "10+ Storybook UI": Boxes,
  "5+ Microservices": Boxes,
  "i18n Migration": Languages,
  "Attendance Reports": Award,
  "Pull Requests": Code2,
  "Code Reviews": Globe2,
};

export function Experience() {
  const [campx, hacktoberfest] = portfolio.experience;
  const { dsa } = portfolio;

  return (
    <section id="experience" className="pb-8 md:pb-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-5 md:px-8">
        <SectionTitle kicker="Experience" title="Work and open source" icon={BriefcaseBusiness} />

        <div className="grid gap-4 sm:gap-5 lg:grid-cols-[1.45fr_0.9fr]">
          <article className="card p-5 sm:p-6 md:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface-2 text-red">
                  <BriefcaseBusiness className="size-5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold sm:text-2xl">{campx.company}</h3>
                  <p className="text-sm text-muted">{campx.title}</p>
                </div>
              </div>
              <div className="sm:text-right">
                <p className="text-sm text-muted">{campx.period}</p>
                <p className="text-xs text-muted">{campx.mode}</p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {campx.highlights.map((item) => {
                const Icon = highlightIcons[item.label] ?? Award;
                return (
                  <div key={item.label} className="rounded-xl border border-border bg-surface-2 px-4 py-4">
                    <div className="flex items-center gap-2">
                      <Icon className={`size-4 ${item.accent ? "text-red" : "text-muted"}`} strokeWidth={1.75} />
                      <p className={`text-sm font-medium ${item.accent ? "text-red" : "text-text"}`}>
                        {item.label}
                      </p>
                    </div>
                    <p className="mt-2 text-xs text-muted">{item.detail}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {campx.stack.map((item) => (
                <span key={item} className="rounded-full border border-border px-3 py-1 text-xs text-muted">
                  {item}
                </span>
              ))}
            </div>
          </article>

          <div className="grid gap-5">
            <article className="card p-6 md:p-8">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-2xl border border-border bg-surface-2 text-red">
                  <Globe2 className="size-5" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{hacktoberfest.company}</h3>
                  <p className="text-sm text-muted">{hacktoberfest.title}</p>
                </div>
              </div>
              <p className="mt-2 text-xs text-muted">
                {hacktoberfest.period} · {hacktoberfest.mode}
              </p>
              <div className="mt-5 grid gap-3">
                {hacktoberfest.highlights.map((item) => {
                  const Icon = highlightIcons[item.label] ?? Award;
                  return (
                    <div key={item.label} className="rounded-xl border border-border bg-surface-2 px-4 py-4">
                      <div className="flex items-center gap-2">
                        <Icon className={`size-4 ${item.accent ? "text-red" : "text-muted"}`} strokeWidth={1.75} />
                        <p className={`text-sm font-medium ${item.accent ? "text-red" : "text-text"}`}>
                          {item.label}
                        </p>
                      </div>
                      <p className="mt-2 text-xs text-muted">{item.detail}</p>
                    </div>
                  );
                })}
              </div>
            </article>

            <article id="dsa" className="card p-6 md:p-8">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-2xl border border-border bg-surface-2 text-red">
                  <Code2 className="size-5" strokeWidth={1.75} />
                </span>
                <h3 className="text-xl font-semibold">{dsa.title}</h3>
              </div>
              <ul className="mt-6 space-y-4">
                {dsa.items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="block rounded-xl border border-border bg-surface-2 px-4 py-4 transition hover:border-red"
                    >
                      <p className="text-xs tracking-[0.14em] text-muted uppercase">{item.label}</p>
                      <p className="mt-1 text-sm font-medium">{item.value}</p>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
