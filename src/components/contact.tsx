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
    <section id="contact" className="section-padding bg-bg scroll-mt-24">
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-secondary uppercase">
              Get in touch
            </p>
            <h2 className="mt-4 font-serif text-4xl font-bold tracking-tight text-text sm:text-5xl">
              Let&apos;s hear from you.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-text-muted">
              We&apos;d love to hear from you! Reach out through any of these channels.
            </p>

            <div className="mt-10 space-y-8 border-t border-border pt-8">
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="font-semibold text-text">Our Location</p>
                  <p className="mt-1 whitespace-pre-line text-text-muted">
                    {siteConfig.location}
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="font-semibold text-text">Email Us</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-1 inline-block text-secondary hover:underline"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="font-semibold text-text">Call Us</p>
                  <a
                    href={siteConfig.phoneHref}
                    className="mt-1 inline-block font-medium text-secondary hover:underline"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-border bg-surface p-6 sm:p-10">
            <h3 className="font-serif text-2xl font-bold text-text">Send Us a Message</h3>
            <form onSubmit={onSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-text">Name</span>
                <input
                  name="name"
                  required
                  placeholder="Your Name"
                  className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-text outline-none transition focus:ring-4 focus:ring-ring"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-text">Email</span>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Your Email"
                  className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-text outline-none transition focus:ring-4 focus:ring-ring"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm font-medium text-text">Subject</span>
                <input
                  name="subject"
                  placeholder="Subject"
                  className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-text outline-none transition focus:ring-4 focus:ring-ring"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm font-medium text-text">Message</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Your Message"
                  className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-text outline-none transition focus:ring-4 focus:ring-ring"
                />
              </label>
              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex items-center gap-2 rounded-full bg-primary-deep px-8 py-3.5 font-semibold text-white transition hover:bg-secondary disabled:opacity-70 dark:bg-secondary dark:hover:bg-accent"
                >
                  {status === "loading" && <Loader2 size={18} className="animate-spin" />}
                  Send Message
                </button>
              </div>
            </form>

            <div className="mt-4 min-h-6 text-sm" aria-live="polite">
              {status === "loading" && (
                <p className="text-text-muted">Sending your message...</p>
              )}
              {status === "success" && (
                <p className="inline-flex items-center gap-2 text-green-700 dark:text-green-400">
                  <CheckCircle2 size={18} /> Thank you for the message! You will hear from
                  us. O pee nɔ̃́! O mãã nũ wa he.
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
    </section>
  );
}
