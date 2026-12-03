import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { portfolio } from "@/content/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-5 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="text-sm font-medium">{portfolio.name}</p>
          <p className="mt-1 text-sm text-muted">{portfolio.shortRole}</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={portfolio.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted transition hover:border-red hover:text-red"
          >
            <Github className="size-5" strokeWidth={1.5} />
          </a>
          <a
            href={portfolio.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted transition hover:border-red hover:text-red"
          >
            <Linkedin className="size-5" strokeWidth={1.5} />
          </a>
          <a
            href={`mailto:${portfolio.email}`}
            aria-label="Email"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted transition hover:border-red hover:text-red"
          >
            <Mail className="size-5" strokeWidth={1.5} />
          </a>
          <a
            href={`tel:${portfolio.phone}`}
            aria-label="Phone"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted transition hover:border-red hover:text-red"
          >
            <Phone className="size-5" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </footer>
  );
}
