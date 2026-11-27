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
    }, 4500);
    return () => window.clearInterval(id);
  }, [paused]);

  const prev = () =>
    setIndex((i) => (i - 1 + outreachItems.length) % outreachItems.length);
  const next = () => setIndex((i) => (i + 1) % outreachItems.length);

  return (
    <section id="outreaches" className="section-padding bg-bg scroll-mt-24">
      <div className="container-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
            Impact
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-text sm:text-4xl">
            Our Recent Outreach Programs
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-secondary" />
          <p className="mt-6 text-lg text-text-muted">
            Capturing moments from our impactful community engagement programs
          </p>
        </div>

        <div
          className="relative mt-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden rounded-3xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {outreachItems.map((item) => (
                <div key={item.title} className="w-full shrink-0 px-1">
                  <article className="glass-card grid overflow-hidden rounded-3xl md:grid-cols-2">
                    <div className="relative min-h-64 md:min-h-[24rem]">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                    <div className="flex flex-col justify-center p-8 md:p-10">
                      <p className="text-sm font-semibold uppercase tracking-wide text-secondary">
                        {item.date}
                      </p>
                      <h3 className="mt-3 font-serif text-2xl font-bold text-text sm:text-3xl">
                        {item.title}
                      </h3>
                      <p className="mt-4 text-lg leading-8 text-text-muted">
                        {item.description}
                      </p>
                      <div className="mt-6 flex items-center gap-2 text-text-muted">
                        <MapPin size={18} className="text-secondary" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <button
            aria-label="Previous outreach"
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-primary-deep/80 p-3 text-white backdrop-blur transition hover:bg-secondary md:left-5"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            aria-label="Next outreach"
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-primary-deep/80 p-3 text-white backdrop-blur transition hover:bg-secondary md:right-5"
          >
            <ChevronRight size={20} />
          </button>

          <div className="mt-5 flex justify-center gap-2">
            {outreachItems.map((item, i) => (
              <button
                key={item.title}
                aria-label={`Go to outreach ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all ${
                  i === index
                    ? "w-8 bg-secondary"
                    : "w-2.5 bg-border hover:bg-secondary/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
