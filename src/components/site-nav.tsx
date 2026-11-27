"use client";

import Image from "next/image";
import {
  BookOpen,
  Calendar,
  Eye,
  FileText,
  Menu,
  Moon,
  Sun,
  Target,
  Users,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useTheme } from "./theme-provider";
import {
  events,
  executives,
  mission,
  navItems,
  resources,
  siteConfig,
  vision,
  type NavItemId,
} from "@/data/site";

const iconMap = {
  users: Users,
  eye: Eye,
  target: Target,
  file: FileText,
  calendar: Calendar,
  book: BookOpen,
};

export function SiteNav() {
  const { theme, toggleTheme, mounted } = useTheme();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<NavItemId>("executives");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (
        detail === "executives" ||
        detail === "vision" ||
        detail === "mission" ||
        detail === "constitution" ||
        detail === "events" ||
        detail === "resources"
      ) {
        setActive(detail as NavItemId);
      }
      setOpen(true);
    };
    window.addEventListener("adasu:open-sidebar", handler as EventListener);
    return () =>
      window.removeEventListener("adasu:open-sidebar", handler as EventListener);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <div
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-surface/85 shadow-sm backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="container-shell flex h-16 items-center justify-between gap-4">
          <button
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className={`flex h-11 w-11 items-center justify-center rounded-full transition ${
              scrolled
                ? "bg-primary-deep text-white hover:bg-secondary"
                : "bg-primary-deep/90 text-white shadow-lg backdrop-blur hover:bg-secondary"
            }`}
          >
            <Menu size={20} />
          </button>

          <div className="flex items-center gap-6">
            <a
              href="#"
              className={`font-serif text-sm font-semibold tracking-wide transition sm:text-base ${
                scrolled ? "text-text" : "text-white"
              }`}
            >
              ADASU<span className="hidden sm:inline">-KNUST</span>
            </a>
            <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
              {[
                { href: "#about", label: "About" },
                { href: "#outreaches", label: "Outreach" },
                { href: "#contact", label: "Contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition hover:text-secondary ${
                    scrolled ? "text-text-muted" : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#executives"
                className={`text-sm font-medium transition hover:text-secondary ${
                  scrolled ? "text-text-muted" : "text-white/80 hover:text-white"
                }`}
              >
                Executives
              </a>
            </nav>
          </div>

          <button
            aria-label="Toggle dark mode"
            aria-pressed={mounted && theme === "dark"}
            onClick={toggleTheme}
            className={`flex h-11 w-11 items-center justify-center rounded-full border transition ${
              scrolled
                ? "border-border bg-surface text-text hover:border-secondary hover:text-secondary"
                : "border-white/20 bg-white/10 text-white backdrop-blur hover:bg-white/20"
            }`}
          >
            {mounted && theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[60] bg-black/45"
          onClick={close}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Site menu"
        className={`fixed inset-y-0 left-0 z-[70] w-[min(100vw,860px)] overflow-hidden bg-[linear-gradient(160deg,#1b3448,#122635)] text-white shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col md:flex-row">
          <div className="border-b border-white/10 md:w-72 md:border-b-0 md:border-r">
            <div className="flex items-center gap-3 p-5">
              <Image
                src="/logo.png"
                alt="ADASU logo"
                width={56}
                height={56}
                className="rounded-full bg-white p-1"
              />
              <div className="min-w-0">
                <p className="font-serif text-sm font-semibold leading-snug">
                  ADA Students&apos; Union (ADASU)- KNUST Chapter
                </p>
              </div>
              <button
                aria-label="Close menu"
                onClick={close}
                className="ml-auto rounded-full p-2 hover:bg-white/10 md:hidden"
              >
                <X size={18} />
              </button>
            </div>
            <nav className="flex overflow-x-auto px-3 pb-3 md:block md:px-3 md:pb-6">
              {navItems.map((item) => {
                const Icon = iconMap[item.icon];
                const isActive = active === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActive(item.id)}
                    className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition md:mb-1 md:w-full ${
                      isActive
                        ? "bg-white/12 text-white"
                        : "text-white/75 hover:bg-white/8 hover:text-white"
                    }`}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="relative flex-1 overflow-y-auto p-6 md:p-8">
            <button
              aria-label="Close menu"
              onClick={close}
              className="absolute right-4 top-4 hidden rounded-full p-2 hover:bg-white/10 md:inline-flex"
            >
              <X size={20} />
            </button>

            {active === "executives" && (
              <div>
                <h2 className="font-serif text-2xl font-bold">Our Executive Team</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {executives.map((ex) => (
                    <div
                      key={ex.name}
                      className="flex items-center gap-4 rounded-2xl bg-white/6 p-4"
                    >
                      <Image
                        src={ex.image}
                        alt={ex.alt}
                        width={64}
                        height={64}
                        className="h-16 w-16 rounded-full object-cover ring-2 ring-secondary/60"
                      />
                      <div>
                        <p className="font-semibold">{ex.name}</p>
                        <p className="text-sm text-secondary">{ex.role}</p>
                        <p className="text-xs text-white/65">{ex.institution}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {active === "vision" && (
              <div className="max-w-2xl">
                <h2 className="font-serif text-2xl font-bold">{vision.title}</h2>
                {vision.paragraphs.map((p) => (
                  <p key={p} className="mt-4 leading-8 text-white/85">
                    {p}
                  </p>
                ))}
              </div>
            )}

            {active === "mission" && (
              <div className="max-w-2xl">
                <h2 className="font-serif text-2xl font-bold">{mission.title}</h2>
                <p className="mt-4 text-white/85">{mission.intro}</p>
                <ul className="mt-4 space-y-2 text-white/85">
                  {mission.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {active === "constitution" && (
              <div className="max-w-2xl">
                <h2 className="font-serif text-2xl font-bold">Constitution</h2>
                <p className="mt-4 leading-8 text-white/85">
                  Our constitution guides our operations and ensures transparency and
                  accountability in all our activities.
                </p>
                <a
                  href={siteConfig.constitutionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex rounded-full bg-secondary px-6 py-3 font-semibold text-white hover:bg-accent"
                >
                  Download Constitution (PDF)
                </a>
              </div>
            )}

            {active === "events" && (
              <div className="max-w-2xl">
                <h2 className="font-serif text-2xl font-bold">Upcoming Events</h2>
                <div className="mt-6 space-y-4">
                  {events.map((ev) => (
                    <div key={ev.title} className="flex gap-4 rounded-2xl bg-white/6 p-4">
                      <div className="flex w-20 shrink-0 items-center justify-center rounded-xl bg-secondary/20 px-2 py-3 text-center text-xs font-bold uppercase tracking-wide text-secondary">
                        {ev.month}
                      </div>
                      <div>
                        <p className="font-semibold">{ev.title}</p>
                        <p className="text-sm text-white/70">{ev.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <a
                  href={siteConfig.calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex rounded-full bg-secondary px-6 py-3 font-semibold text-white hover:bg-accent"
                >
                  View Full Calendar
                </a>
              </div>
            )}

            {active === "resources" && (
              <div className="max-w-2xl">
                <h2 className="font-serif text-2xl font-bold">Student Resources</h2>
                <ul className="mt-6 space-y-3">
                  {resources.map((r) => (
                    <li key={r.label}>
                      <a
                        href={r.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/85 underline decoration-white/25 underline-offset-4 hover:text-white hover:decoration-secondary"
                      >
                        {r.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
