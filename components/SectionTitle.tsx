import type { LucideIcon } from "lucide-react";

export function SectionTitle({
  kicker,
  title,
  icon: Icon,
}: {
  kicker: string;
  title: string;
  icon: LucideIcon;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
      <div className="min-w-0">
        <p className="inline-flex items-center gap-2 text-xs tracking-[0.18em] text-muted uppercase">
          <Icon className="size-3.5 shrink-0 text-red" strokeWidth={2} />
          {kicker}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      </div>
    </div>
  );
}
