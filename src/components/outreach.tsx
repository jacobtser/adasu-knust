"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { outreachItems } from "@/data/site";

export function Outreach() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || outreachItems.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % outreachItems.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [paused]);

  const prev = () =>
    setIndex((i) => (i - 1 + outreachItems.length) % outreachItems.length);
  const next = () => setIndex((i) => (i + 1) % outreachItems.length);

  return (
    <section id="outreaches" className="section-padding bg-bg-alt scroll-mt-24">
      <div className="container-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-secondary uppercase">
              Community impact
            </p>
            <h2 className="mt-4 font-serif text-4xl font-bold tracking-tight text-text sm:text-5xl">
              Recent outreach programs
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-text-muted">
            Capturing moments from our impactful community engagement programs across the
            Ada community.
          </p>
        </div>

        <div
          className="relative mt-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {outreachItems.map((item) => (
                <div key={item.title} className="w-full shrink-0">
                  <article className="grid overflow-hidden border border-border bg-surface lg:grid-cols-[1.15fr_0.85fr]">
                    <div className="relative min-h-[18rem] sm:min-h-[24rem] lg:min-h-[32rem]">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 60vw"
                      />
                    </div>
                    <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                      <p className="text-xs font-semibold tracking-[0.2em] text-secondary uppercase">
                        {item.date}
                      </p>
                      <h3 className="mt-4 font-serif text-3xl font-bold leading-tight text-text sm:text-4xl">
                        {item.title}
                      </h3>
                      <p className="mt-5 max-w-xl text-lg leading-8 text-text-muted">
                        {item.description}
                      </p>
                      <div className="mt-8 flex items-center gap-2 text-sm text-text-muted">
                        <MapPin size={17} className="text-secondary" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <div className="flex gap-2">
              {outreachItems.map((item, i) => (
                <button
                  key={item.title}
                  aria-label={`Go to outreach ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-secondary" : "w-2.5 bg-border hover:bg-secondary/50"}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                aria-label="Previous outreach"
                onClick={prev}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-text transition hover:border-secondary hover:text-secondary"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                aria-label="Next outreach"
                onClick={next}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-text transition hover:border-secondary hover:text-secondary"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
