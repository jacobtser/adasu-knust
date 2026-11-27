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
    <section id="contact" className="section-padding bg-bg-alt scroll-mt-24">
      <div className="container-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
            Get In Touch
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-text sm:text-4xl">
            Contact Us
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-secondary" />
          <p className="mt-6 text-lg text-text-muted">
            We&apos;d love to hear from you! Reach out through any of these channels.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="glass-card rounded-2xl p-7 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary/12 text-secondary">
              <MapPin size={26} />
            </div>
            <h3 className="mt-4 font-serif text-xl font-semibold">Our Location</h3>
            <p className="mt-2 whitespace-pre-line text-text-muted">
              {siteConfig.location}
            </p>
          </div>
          <div className="glass-card rounded-2xl p-7 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary/12 text-secondary">
              <Mail size={26} />
            </div>
            <h3 className="mt-4 font-serif text-xl font-semibold">Email Us</h3>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-2 inline-block text-secondary hover:underline"
            >
              {siteConfig.email}
            </a>
          </div>
          <div className="glass-card rounded-2xl p-7 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary/12 text-secondary">
              <Phone size={26} />
            </div>
            <h3 className="mt-4 font-serif text-xl font-semibold">Call Us</h3>
            <a
              href={siteConfig.phoneHref}
              className="mt-2 inline-block font-medium text-secondary hover:underline"
            >
              {siteConfig.phone}
            </a>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-3xl">
          <div className="glass-card rounded-3xl p-6 sm:p-10">
            <h3 className="text-center font-serif text-2xl font-bold">
              Send Us a Message
            </h3>
            <form onSubmit={onSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
              <input
                name="name"
                required
                placeholder="Your Name"
                className="rounded-xl border border-border bg-bg px-4 py-3 text-text outline-none ring-secondary/0 transition focus:ring-4 focus:ring-ring"
              />
              <input
                type="email"
                name="email"
                required
                placeholder="Your Email"
                className="rounded-xl border border-border bg-bg px-4 py-3 text-text outline-none ring-secondary/0 transition focus:ring-4 focus:ring-ring"
              />
              <input
                name="subject"
                placeholder="Subject"
                className="rounded-xl border border-border bg-bg px-4 py-3 text-text outline-none ring-secondary/0 transition focus:ring-4 focus:ring-ring sm:col-span-2"
              />
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Your Message"
                className="rounded-xl border border-border bg-bg px-4 py-3 text-text outline-none ring-secondary/0 transition focus:ring-4 focus:ring-ring sm:col-span-2"
              />
              <div className="sm:col-span-2 flex justify-center pt-2">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex items-center gap-2 rounded-full bg-secondary px-8 py-3.5 font-semibold text-white transition hover:bg-accent disabled:opacity-70"
                >
                  {status === "loading" && <Loader2 size={18} className="animate-spin" />}
                  Send Message
                </button>
              </div>
            </form>

            <div className="mt-4 min-h-6 text-center text-sm" aria-live="polite">
              {status === "loading" && (
                <p className="text-text-muted">Sending your message...</p>
              )}
              {status === "success" && (
                <p className="inline-flex items-center gap-2 text-green-600 dark:text-green-400">
                  <CheckCircle2 size={18} /> Thank you for the message! You will hear from
                  us. O pee nɔ̃́! O mãã nũ wa he.
                </p>
              )}
              {status === "error" && (
                <p className="inline-flex items-center gap-2 text-red-600 dark:text-red-400">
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
