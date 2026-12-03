"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FileDown, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { portfolio } from "@/content/portfolio";

const links = [
  { href: "/#projects", id: "projects", label: "Projects" },
  { href: "/#experience", id: "experience", label: "Experience" },
  { href: "/#dsa", id: "dsa", label: "DSA" },
  { href: "/#skills", id: "skills", label: "Skills" },
  { href: "/#learning", id: "learning", label: "Learning" },
  { href: "/#education", id: "education", label: "Education" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("projects");

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.15, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));

    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActive("education");
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-bg/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-5 md:px-8">
        <Link href="/" className="truncate text-sm font-semibold tracking-tight">
          <span className="sm:hidden">Nandini</span>
          <span className="hidden sm:inline">{portfolio.name}</span>
        </Link>
        <nav className="hidden items-center gap-4 xl:flex xl:gap-6" aria-label="Sections">
          {links.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              onClick={() => setActive(link.id)}
              className={`text-sm transition-colors ${active === link.id
                  ? "text-text underline decoration-red decoration-2 underline-offset-8"
                  : "text-muted hover:text-text"
                }`}
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
          <a
            href={portfolio.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-red px-3 py-1.5 text-sm font-medium text-white"
          >
            <FileDown className="size-3.5" strokeWidth={2} />
            Resume
          </a>
        </nav>
        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-muted transition hover:border-red hover:text-red"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-nav" className="border-t border-border bg-surface xl:hidden" aria-label="Sections">
          <ul className="flex flex-col px-5 py-2">
            {links.map((link) => (
              <li key={link.id}>
                <Link
                  href={link.href}
                  className="block py-3 text-sm text-muted hover:text-text"
                  onClick={() => {
                    setActive(link.id);
                    setOpen(false);
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={portfolio.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 py-3 text-sm text-red"
                onClick={() => setOpen(false)}
              >
                <FileDown className="size-4" strokeWidth={2} />
                Resume
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
