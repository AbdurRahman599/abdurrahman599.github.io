"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, m, LazyMotion, domAnimation } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { mainNav } from "@/data/navigation";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { Monogram } from "./monogram";
import { ThemeToggle } from "./theme-toggle";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on navigation.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Escape closes the menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/80 backdrop-blur-xl supports-[backdrop-filter]:bg-bg/70">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex min-h-11 items-center gap-3 rounded-md" aria-label={`${profile.name}, home`}>
          <Monogram className="transition-colors group-hover:border-accent/60" />
          <span className="hidden text-sm font-semibold tracking-tight text-fg sm:inline">{profile.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex min-h-11 items-center rounded-md px-3 text-sm transition-colors",
                      active ? "text-fg" : "text-muted hover:text-fg",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3 -bottom-[11px] h-px bg-accent transition-opacity",
                        active ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <a
            href={profile.documents.resume}
            className="hidden min-h-9 items-center rounded-lg border border-line px-3 font-mono text-xs text-fg transition-colors hover:border-accent/60 sm:inline-flex"
          >
            Resume
            <span className="sr-only"> (PDF)</span>
          </a>
          <ThemeToggle />
          <button
            ref={buttonRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-lg text-fg hover:bg-bg-2 md:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>

      <LazyMotion features={domAnimation}>
        <AnimatePresence initial={false}>
          {open ? (
            <m.div
              id={menuId}
              ref={panelRef}
              key="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="border-t border-line bg-bg md:hidden"
            >
              <nav aria-label="Mobile" className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
                <ul className="flex flex-col">
                  {[{ label: "Home", href: "/" }, ...mainNav].map((item) => {
                    const active = item.href === "/" ? pathname === "/" : isActive(pathname, item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex min-h-12 items-center justify-between border-b border-line/60 text-base",
                            active ? "text-fg" : "text-muted",
                          )}
                        >
                          {item.label}
                          {active ? <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" /> : null}
                        </Link>
                      </li>
                    );
                  })}
                  <li>
                    <a href={profile.documents.resume} className="flex min-h-12 items-center text-base text-muted">
                      Resume (PDF)
                    </a>
                  </li>
                </ul>
              </nav>
            </m.div>
          ) : null}
        </AnimatePresence>
      </LazyMotion>
    </header>
  );
}
