"use client";

import { Heart, Menu, Star, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Logo } from "@/components/brand/Logo";
import { PoisonBanner } from "@/components/safety/PoisonBanner";
import { SITE } from "@/lib/config/site";
import { cn } from "@/lib/utils/cn";

import { EcgTrace } from "./EcgTrace";
import { GithubMark } from "./GithubMark";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  { href: "/assess", label: "Assess" },
  { href: "/calculators", label: "Calculators" },
  { href: "/antidotes", label: "Antidotes" },
  { href: "/coverage", label: "Coverage" },
  { href: "/settings", label: "Settings" },
] as const;

function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40">
      <PoisonBanner />
      <div className="no-print border-b border-line/40 bg-canvas">
        <div className="container-page flex h-14 items-center gap-2">
          <Link
            href="/"
            className="mr-auto rounded-lg no-underline lg:mr-4"
            aria-label={`${SITE.name} home`}
            onClick={() => setOpen(false)}
          >
            <Logo />
          </Link>

          <nav aria-label="Main" className="mr-auto hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {NAV.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "rounded-lg px-3 py-2 font-display text-[15px] font-bold no-underline transition-colors duration-150",
                        active ? "bg-sky-soft text-primary" : "text-muted hover:text-ink",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <Link href="/support" className="btn-pop hidden btn-sm sm:inline-flex">
              <Heart aria-hidden className="size-4 fill-current" strokeWidth={2.5} />
              Support
            </Link>
            <a
              href={SITE.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-outline hidden btn-sm md:inline-flex"
            >
              <GithubMark />
              <Star aria-hidden className="size-4 fill-sun text-ink" strokeWidth={2} />
              Star
              <span className="sr-only">AntidoteLens on GitHub (opens in a new tab)</span>
            </a>
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-[10px] border border-line/60 bg-surface lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? (
                <X aria-hidden className="size-5" strokeWidth={2.5} />
              ) : (
                <Menu aria-hidden className="size-5" strokeWidth={2.5} />
              )}
            </button>
          </div>
        </div>
        <EcgTrace className="text-primary" beats={16} />
        {open && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="border-t border-line/40 bg-surface lg:hidden"
          >
            <ul className="container-page grid gap-1 py-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className="block rounded-lg px-3 py-2.5 font-display font-bold text-ink no-underline hover:bg-sky-soft aria-[current=page]:bg-sky-soft aria-[current=page]:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="mt-2 flex flex-wrap gap-2 px-1">
                <Link href="/support" onClick={() => setOpen(false)} className="btn-pop btn-sm">
                  <Heart aria-hidden className="size-4 fill-current" /> Support
                </Link>
                <a
                  href={SITE.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline btn-sm"
                >
                  <GithubMark /> Star on GitHub
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
