import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileDown, Github, Linkedin, MapPin } from "lucide-react";
import { portfolio } from "@/content/portfolio";

export function Hero() {
  return (
    <section className="border-b border-border py-8 sm:py-10 md:py-16">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-8 px-4 sm:px-5 md:flex-row md:items-center md:justify-between md:gap-12 md:px-8">
        <div className="relative aspect-[4/5] w-40 shrink-0 overflow-hidden rounded-[1.25rem] border border-border bg-panel shadow-[0_0_40px_rgba(225,6,0,0.12)] sm:w-44 md:w-48">
          <Image
            src="/nandini.jpg"
            alt={portfolio.name}
            fill
            priority
            sizes="(max-width: 640px) 160px, (max-width: 768px) 176px, 192px"
            className="object-cover object-top"
          />
        </div>
        <div className="w-full max-w-2xl text-center md:text-left">
          <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-surface-2 px-3 py-1 text-xs text-muted">
            <MapPin className="size-3.5 shrink-0 text-red" strokeWidth={2} />
            <span className="truncate">
              {portfolio.education.school} · {portfolio.education.detail}
            </span>
          </p>
          <h1 className="mt-4 text-[clamp(2.25rem,8vw,3.75rem)] font-semibold tracking-tight">
            {portfolio.name}
          </h1>
          <p className="mt-3 text-sm text-muted sm:text-base">{portfolio.role}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm transition hover:border-red"
            >
              Live Demos
              <ArrowUpRight className="size-4 text-red" />
            </Link>
            <a
              href={portfolio.resumeUrl}
              className="btn-red inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium"
              target="_blank"
              rel="noreferrer"
            >
              <FileDown className="size-4" strokeWidth={2} />
              Resume
            </a>
            <a
              href={portfolio.github}
              className="btn-outline inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm"
              target="_blank"
              rel="noreferrer"
            >
              <Github className="size-4" strokeWidth={1.75} />
              GitHub
            </a>
            <a
              href={portfolio.linkedin}
              className="btn-red inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin className="size-4" strokeWidth={1.75} />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
