"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import clsx from "clsx";

const navItems = [
  { label: "Destinations", href: "#destinations" },
  { label: "Experiences", href: "#experiences" },
  { label: "Residences", href: "#residences" },
  { label: "About", href: "#why-aurelia" },
  { label: "Journal", href: "#journal" },
];

function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#top" className="group inline-flex items-center gap-3" aria-label="Aurelia home">
      <span className="grid size-9 place-items-center border border-current/35 font-serif text-xl leading-none transition-colors group-hover:border-current/70">
        A
      </span>
      <span className={clsx("leading-none", compact && "hidden sm:block")}>
        <span className="block font-serif text-[1.15rem] font-semibold tracking-[0.16em]">
          AURELIA
        </span>
        <span className="mt-1 block text-[0.56rem] font-semibold uppercase tracking-[0.42em] opacity-75">
          Private Journeys
        </span>
      </span>
    </a>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-50 border-b transition-all duration-500",
          solid
            ? open
              ? "border-ivory/12 bg-ink py-5 text-ivory"
              : "border-ink/10 bg-ivory/92 py-3 text-ink shadow-[0_16px_45px_rgba(37,31,24,0.08)] backdrop-blur-xl"
            : "border-ivory/15 bg-transparent py-5 text-ivory",
        )}
      >
        <div className="mx-auto flex max-w-8xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <Wordmark compact />

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link text-xs font-semibold uppercase tracking-[0.24em] opacity-78 transition hover:opacity-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#inquiry"
              className={clsx(
                "hidden items-center gap-2 rounded-full border px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] transition md:inline-flex",
                solid
                  ? "border-ink/18 bg-ink text-ivory hover:bg-gilt"
                  : "border-ivory/30 bg-ivory/10 text-ivory backdrop-blur hover:bg-ivory hover:text-ink",
              )}
            >
              Plan Your Journey
              <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
            </a>
            <button
              type="button"
              className={clsx(
                "grid size-11 place-items-center rounded-full border transition lg:hidden",
                solid
                  ? open
                    ? "border-champagne bg-transparent text-ivory"
                    : "border-ink/15 bg-ink text-ivory"
                  : "border-ivory/25 bg-ivory/10 text-ivory backdrop-blur",
              )}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className={clsx(
          "fixed inset-0 z-40 bg-ink px-6 pb-8 pt-28 text-ivory transition duration-300 lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden={!open}
      >
        <div className={clsx(open && "animate-menu-in")}>
          <div className="border-y border-ivory/12 py-8">
            {navItems.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className="group flex items-center justify-between py-5 font-serif text-4xl leading-none text-ivory"
                onClick={() => setOpen(false)}
              >
                <span>{item.label}</span>
                <span className="text-sm text-champagne">0{index + 1}</span>
              </a>
            ))}
          </div>
          <a
            href="#inquiry"
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ivory px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] text-ink transition hover:bg-champagne"
            onClick={() => setOpen(false)}
          >
            Plan Your Journey
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <p className="mt-8 max-w-sm text-sm leading-7 text-ivory/58">
            Private itineraries, residences, and rare access designed through a discreet global office.
          </p>
        </div>
      </div>
    </>
  );
}
