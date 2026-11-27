"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { outreachItems } from "@/data/site";

export function Outreach() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || outreachItems.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % outreachItems.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [paused]);

  const prev = () =>
    setIndex((i) => (i - 1 + outreachItems.length) % outreachItems.length);
  const next = () => setIndex((i) => (i + 1) % outreachItems.length);
  const item = outreachItems[index];

  return (
    <section id="outreaches" className="scroll-mt-24 bg-primary-deep text-[#f4f1ea]">
      <div className="container-shell section-padding">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.32em] text-[#d4c49a] uppercase">
              Community impact
            </p>
            <h2 className="mt-5 font-serif text-[clamp(2.2rem,5vw,3.75rem)] font-bold leading-[1.05] tracking-tight text-[#fbf8f2]">
              Work that reaches beyond campus.
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              aria-label="Previous outreach"
              onClick={prev}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-[#fbf8f2] transition hover:bg-white/10"
            >
              <ArrowLeft size={20} />
            </button>
            <button
              aria-label="Next outreach"
              onClick={next}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-[#fbf8f2] transition hover:bg-white/10"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        <div
          className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative min-h-[20rem] overflow-hidden sm:min-h-[28rem] lg:col-span-7 lg:min-h-[34rem]">
            <Image
              src={item.image}
              alt={item.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>

          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-secondary uppercase">
              {item.date}
            </p>
            <h3 className="mt-4 font-serif text-3xl font-bold leading-tight text-[#fbf8f2] sm:text-4xl">
              {item.title}
            </h3>
            <p className="mt-6 text-lg leading-8 text-[#d0dae2]">{item.description}</p>
            <div className="mt-8 flex items-center gap-2 text-sm text-[#c2ced8]">
              <MapPin size={17} className="text-gold" />
              <span>{item.location}</span>
            </div>

            <div className="mt-10 flex gap-3">
              {outreachItems.map((o, i) => (
                <button
                  key={o.title}
                  aria-label={`Go to outreach ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${i === index ? "w-10 bg-secondary" : "w-5 bg-white/25 hover:bg-white/45"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
