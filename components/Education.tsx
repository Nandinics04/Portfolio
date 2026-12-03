import { Award, GraduationCap, Medal, Trophy } from "lucide-react";
import { SectionTitle } from "@/components/SectionTitle";
import { portfolio } from "@/content/portfolio";

const achievementIcons = [Trophy, Medal, Award, Award];

export function Education() {
  return (
    <section id="education" className="pb-16 md:pb-24">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 sm:px-5 md:grid-cols-[1.1fr_1fr] md:gap-5 md:px-8">
        <div>
          <SectionTitle kicker="Education" title="Academic path" icon={GraduationCap} />
          <article className="card p-5 sm:p-6 md:p-8">
            <div className="flex items-start gap-3">
              <span className="inline-flex size-10 items-center justify-center rounded-2xl border border-border bg-surface-2 text-red">
                <GraduationCap className="size-5" strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="text-xl font-semibold">{portfolio.education.school}</h3>
                <p className="mt-1 text-sm text-muted">{portfolio.education.degree}</p>
                <p className="mt-1 text-sm text-red">{portfolio.education.detail}</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {portfolio.education.courses.map((course) => (
                <span
                  key={course}
                  className="rounded-full border border-border px-3 py-1 text-xs text-muted"
                >
                  {course}
                </span>
              ))}
            </div>
          </article>
        </div>

        <div>
          <SectionTitle kicker="Achievements" title="Recognition" icon={Trophy} />
          <div className="grid gap-3">
            {portfolio.achievements.map((item, index) => {
              const Icon = achievementIcons[index] ?? Award;
              return (
                <article key={item.title} className="card flex items-start gap-3 p-5">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface-2 text-red">
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted">{item.detail}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
