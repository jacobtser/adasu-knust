"use client";

import { Loader2 } from "lucide-react";
import { FormEvent, useState, type SVGProps } from "react";
import { siteConfig } from "@/data/site";

function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  );
}
function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.244 2H21l-6.56 7.5L22.16 22h-6.04l-4.73-6.18L5.98 22H3.22l7.02-8.02L2 2h6.2l4.27 5.64L18.24 2Zm-2.12 17.95h1.67L7.3 3.94H5.5l10.62 16.01Z" />
    </svg>
  );
}
function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5Zm4.25 4a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 1.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm4.88-2.44a1.13 1.13 0 1 1 0 2.26 1.13 1.13 0 0 1 0-2.26Z" />
    </svg>
  );
}
function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M6.94 8.5a1.56 1.56 0 1 1 0-3.12 1.56 1.56 0 0 1 0 3.12ZM5.6 9.9h2.68V19H5.6V9.9Zm4.36 0h2.56v1.24h.04c.36-.67 1.23-1.38 2.54-1.38 2.72 0 3.22 1.79 3.22 4.12V19h-2.68v-4.53c0-1.08-.02-2.47-1.5-2.47-1.51 0-1.74 1.18-1.74 2.39V19H9.96V9.9Z" />
    </svg>
  );
}
function YouTubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M23 12.07a7.63 7.63 0 0 0-1.34-3.5 2.7 2.7 0 0 0-1.9-.8C17.1 7.57 12 7.57 12 7.57s-5.1 0-7.76.2a2.7 2.7 0 0 0-1.9.8A7.63 7.63 0 0 0 1 12.07a28 28 0 0 0-.22 3.03v1.42A28 28 0 0 0 1 19.55a7.63 7.63 0 0 0 1.34 3.5 3.2 3.2 0 0 0 2.1.82c1.52.15 7.56.2 7.56.2s5.1-.01 7.76-.21a2.7 2.7 0 0 0 1.9-.81 7.63 7.63 0 0 0 1.34-3.5 28 28 0 0 0 .22-3.03v-1.42A28 28 0 0 0 23 12.07ZM9.75 15.6v-5.58l5.14 2.8-5.14 2.78Z" />
    </svg>
  );
}
function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.52 3.48A11.8 11.8 0 0 0 12.04 0C5.5 0 .18 5.32.18 11.86c0 2.09.55 4.13 1.58 5.93L.08 24l6.36-1.67a11.83 11.83 0 0 0 5.6 1.43h.01c6.54 0 11.86-5.32 11.86-11.86 0-3.17-1.23-6.15-3.39-8.42Zm-8.48 18.27h-.01a9.84 9.84 0 0 1-5.01-1.37l-.36-.21-3.78.99 1.01-3.68-.23-.38a9.84 9.84 0 0 1-1.51-5.24c0-5.44 4.43-9.86 9.88-9.86 2.64 0 5.12 1.03 6.98 2.9a9.8 9.8 0 0 1 2.89 6.98c0 5.44-4.43 9.87-9.86 9.87Zm5.41-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export function Footer() {
  const [nlStatus, setNlStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");

  async function onNewsletter(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setNlStatus("loading");
    try {
      const res = await fetch(siteConfig.formspreeEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("fail");
      form.reset();
      setNlStatus("ok");
    } catch {
      setNlStatus("err");
    }
  }

  const socials = [
    { href: siteConfig.socials.facebook, icon: FacebookIcon, label: "Facebook" },
    { href: siteConfig.socials.twitter, icon: XIcon, label: "Twitter" },
    { href: siteConfig.socials.instagram, icon: InstagramIcon, label: "Instagram" },
    { href: siteConfig.socials.linkedin, icon: LinkedInIcon, label: "LinkedIn" },
    { href: siteConfig.socials.youtube, icon: YouTubeIcon, label: "YouTube" },
  ];

  return (
    <footer className="bg-primary-deep text-[#f4f1ea]">
      <div className="container-shell py-16">
        <div className="grid gap-12 border-b border-white/10 pb-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1.2fr]">
          <div>
            <p className="font-serif text-3xl font-bold">{siteConfig.name}</p>
            <p className="mt-4 max-w-sm text-base leading-7 text-[#c7d3dd]">
              Empowering student voices, fostering community, and driving positive change
              in ADA Communities.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#f4f1ea] transition hover:border-secondary hover:bg-secondary hover:text-white"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] text-[#d8c9a7] uppercase">
              Quick Links
            </h4>
            <ul className="mt-5 space-y-3 text-[#d9e1e8]">
              <li>
                <a href="#" className="hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white">
                  About
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent("adasu:open-sidebar", { detail: "executives" }),
                    )
                  }
                  className="hover:text-white"
                >
                  Executives
                </button>
              </li>
              <li>
                <a href="#contact" className="hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] text-[#d8c9a7] uppercase">
              Resources
            </h4>
            <ul className="mt-5 space-y-3 text-[#d9e1e8]">
              <li>
                <a
                  href={siteConfig.constitutionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Constitution
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Event Calendar
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.scholarshipUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Scholarships
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] text-[#d8c9a7] uppercase">
              Newsletter
            </h4>
            <p className="mt-5 text-[#c7d3dd]">
              Subscribe to our newsletter for updates and announcements.
            </p>
            <form onSubmit={onNewsletter} className="mt-5 space-y-3">
              <input
                type="hidden"
                name="_subject"
                value="New ADASU Newsletter Subscription"
              />
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Your Email"
                  className="w-full rounded-full border border-white/15 bg-white/5 px-5 py-3 text-white placeholder:text-white/45 outline-none focus:ring-2 focus:ring-secondary"
                />
                <button
                  type="submit"
                  disabled={nlStatus === "loading"}
                  className="rounded-full bg-secondary px-6 py-3 font-semibold text-white transition hover:bg-accent disabled:opacity-70"
                >
                  {nlStatus === "loading" ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    "Subscribe"
                  )}
                </button>
              </div>
              <div className="min-h-5 text-sm" aria-live="polite">
                {nlStatus === "ok" && (
                  <span className="text-green-300">
                    Welcome aboard! Check your inbox to confirm your subscription. O pee
                    nɔ̃́!
                  </span>
                )}
                {nlStatus === "err" && (
                  <span className="text-red-300">
                    Could not subscribe right now. Please try again or email us.
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-sm text-[#b8c7d3] md:flex-row">
          <p>&copy; 2026 {siteConfig.name} - KNUST Chapter. All rights reserved.</p>
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <span>Crafted with care by</span>
            <a
              href={siteConfig.developer.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#f4f1ea] hover:text-secondary"
            >
              {siteConfig.developer.name}
            </a>
            <a
              href={siteConfig.developer.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Developer LinkedIn"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 hover:border-secondary hover:text-secondary"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href={siteConfig.developer.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Developer WhatsApp"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 hover:border-secondary hover:text-secondary"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
