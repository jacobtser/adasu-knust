import Image from "next/image";
import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <header className="relative isolate min-h-[100svh] overflow-hidden bg-[#102231] text-[#f7f4ee]">
      <div className="absolute inset-0">
        <Image
          src="/images/2.jpg"
          alt="ADASU outreach in the Ada community"
          fill
          priority
          className="object-cover object-[center_30%] opacity-35"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,34,49,0.35)_0%,rgba(16,34,49,0.15)_30%,rgba(16,34,49,0.72)_72%,rgba(16,34,49,0.96)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,34,49,0.82)_0%,rgba(16,34,49,0.35)_45%,rgba(16,34,49,0.68)_100%)]" />
      </div>

      <div className="relative container-shell flex min-h-[100svh] flex-col justify-end pb-14 pt-32 sm:pb-18 lg:pb-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-5xl">
            <p className="text-[11px] font-semibold tracking-[0.32em] text-[#d4c49a] uppercase sm:text-xs">
              Ada Students’ Union &middot; KNUST Chapter
            </p>

            <h1 className="mt-6 font-serif text-[clamp(3.2rem,9vw,7.5rem)] font-bold leading-[0.88] tracking-[-0.035em] text-[#fbf8f2]">
              <span className="block">Where Ada</span>
              <span className="block">students find</span>
              <span className="block text-secondary">their voice.</span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-[#d7e0e7] sm:text-lg">
              A student union rooted in heritage, driven by service, and committed to the
              welfare and growth of every Ada student at KNUST.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href="#about"
                className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#fbf8f2] transition hover:text-secondary"
              >
                Scroll to explore <ArrowDown size={16} className="animate-bounce" />
              </a>
              <div className="hidden h-px flex-1 bg-white/15 sm:block" />
              <a
                href="#contact"
                className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-[#fbf8f2] transition hover:bg-white/10"
              >
                Contact the chapter
              </a>
            </div>
          </div>

          <div className="hidden lg:block lg:pb-4">
            <div className="flex h-36 w-36 items-center justify-center rounded-full border border-white/20 bg-white/10 p-3 backdrop-blur-sm xl:h-44 xl:w-44">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-white p-2">
                <Image
                  src="/logo.png"
                  alt="ADA Students Union Logo"
                  width={256}
                  height={256}
                  priority
                  className="h-full w-full rounded-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/15 pt-8 sm:grid-cols-4">
          {[
            { value: "6", label: "Executive officers" },
            { value: "3", label: "Core pillars" },
            { value: "2025", label: "Community outreach" },
            { value: "1", label: "Shared purpose" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-3xl font-semibold text-[#fbf8f2] sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-[#bfcbd5]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
