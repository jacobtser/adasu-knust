"use client";

import { Mail, MapPin, Phone, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { FormEvent, useState } from "react";
import { siteConfig } from "@/data/site";

type Status = "idle" | "loading" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("loading");
    try {
      const res = await fetch(siteConfig.formspreeEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 bg-bg">
      <div className="container-shell section-padding">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.32em] text-secondary uppercase">
              Contact
            </p>
            <h2 className="mt-5 font-serif text-[clamp(2.2rem,5vw,3.75rem)] font-bold leading-[1.05] tracking-tight text-text">
              Let&apos;s hear from you.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-8 text-text-muted">
              Questions, partnerships, membership, or support — reach the ADASU-KNUST
              chapter through any channel below.
            </p>

            <div className="mt-12 space-y-8">
              <div className="flex gap-4 border-t border-border pt-6">
                <MapPin size={20} className="mt-0.5 shrink-0 text-secondary" />
                <div>
                  <p className="text-sm font-semibold tracking-wide text-text uppercase">
                    Location
                  </p>
                  <p className="mt-2 whitespace-pre-line text-text-muted">
                    {siteConfig.location}
                  </p>
                </div>
              </div>
              <div className="flex gap-4 border-t border-border pt-6">
                <Mail size={20} className="mt-0.5 shrink-0 text-secondary" />
                <div>
                  <p className="text-sm font-semibold tracking-wide text-text uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-2 inline-block text-text-muted hover:text-secondary"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
              <div className="flex gap-4 border-t border-border pt-6">
                <Phone size={20} className="mt-0.5 shrink-0 text-secondary" />
                <div>
                  <p className="text-sm font-semibold tracking-wide text-text uppercase">
                    Phone
                  </p>
                  <a
                    href={siteConfig.phoneHref}
                    className="mt-2 inline-block text-text-muted hover:text-secondary"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-border bg-surface p-7 sm:p-10">
              <h3 className="font-serif text-2xl font-semibold text-text">
                Send a message
              </h3>
              <form onSubmit={onSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-text">Name</span>
                  <input
                    name="name"
                    required
                    placeholder="Your name"
                    className="w-full rounded-none border-b border-border bg-transparent px-0 py-3 text-text outline-none transition placeholder:text-text-muted/60 focus:border-secondary"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-text">Email</span>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Your email"
                    className="w-full rounded-none border-b border-border bg-transparent px-0 py-3 text-text outline-none transition placeholder:text-text-muted/60 focus:border-secondary"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-sm font-medium text-text">
                    Subject
                  </span>
                  <input
                    name="subject"
                    placeholder="Subject"
                    className="w-full rounded-none border-b border-border bg-transparent px-0 py-3 text-text outline-none transition placeholder:text-text-muted/60 focus:border-secondary"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-sm font-medium text-text">
                    Message
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Write your message..."
                    className="w-full resize-y rounded-none border-b border-border bg-transparent px-0 py-3 text-text outline-none transition placeholder:text-text-muted/60 focus:border-secondary"
                  />
                </label>
                <div className="sm:col-span-2 pt-4">
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex items-center gap-2 rounded-full bg-primary-deep px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-secondary disabled:opacity-70 dark:bg-secondary dark:hover:bg-accent"
                  >
                    {status === "loading" && (
                      <Loader2 size={18} className="animate-spin" />
                    )}
                    Send Message
                  </button>
                </div>
              </form>

              <div className="mt-5 min-h-6 text-sm" aria-live="polite">
                {status === "loading" && (
                  <p className="text-text-muted">Sending your message...</p>
                )}
                {status === "success" && (
                  <p className="inline-flex items-center gap-2 text-green-700 dark:text-green-400">
                    <CheckCircle2 size={18} /> Thank you for the message! You will hear
                    from us. O pee nɔ̃́! O mãã nũ wa he.
                  </p>
                )}
                {status === "error" && (
                  <p className="inline-flex items-center gap-2 text-red-700 dark:text-red-400">
                    <AlertCircle size={18} /> There was an error sending your message.
                    Please try again.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
