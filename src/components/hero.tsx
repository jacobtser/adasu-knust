import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <header className="relative isolate overflow-hidden bg-primary-deep text-[#f4f1ea]">
      <Image
        src="/images/2.jpg"
        alt=""
        fill
        priority
        className="-z-20 object-cover object-center opacity-25"
        sizes="100vw"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(18,38,53,0.94)_0%,rgba(18,38,53,0.82)_42%,rgba(18,38,53,0.58)_100%)]" />
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-1/3 bg-[linear-gradient(180deg,rgba(201,162,39,0.14),transparent_60%)] lg:block" />

      <div className="container-shell grid min-h-[100svh] gap-12 pb-16 pt-28 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end lg:pb-20 lg:pt-32">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.24em] text-[#d8c9a7] uppercase">
            <span className="h-px w-10 bg-gold/70" />
            KNUST Chapter, Ghana
          </div>

          <h1 className="mt-7 max-w-4xl font-serif text-[clamp(3rem,7.5vw,6.5rem)] font-bold leading-[0.92] tracking-[-0.03em] text-[#fbfaf7]">
            The voice of Ada students,
            <span className="mt-2 block text-secondary">carried with purpose.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#d9e1e8] sm:text-lg">
            ADA Students’ Union at KNUST brings students together to advocate for welfare,
            grow leaders, and create lasting impact in Ada communities across Ghana.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-7 py-3.5 font-semibold text-white transition hover:bg-[#176682]"
            >
              Explore our union <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-3.5 font-semibold text-[#fbfaf7] transition hover:bg-white/10"
            >
              Contact the chapter
            </a>
          </div>

          <dl className="mt-14 grid gap-6 border-t border-white/15 pt-7 sm:grid-cols-3 sm:max-w-2xl">
            <div>
              <dt className="text-sm text-[#c7d3dd]">Leadership</dt>
              <dd className="mt-1 font-serif text-3xl font-semibold text-[#fbfaf7]">
                6 officers
              </dd>
            </div>
            <div>
              <dt className="text-sm text-[#c7d3dd]">Community focus</dt>
              <dd className="mt-1 font-serif text-3xl font-semibold text-[#fbfaf7]">
                Ada &amp; KNUST
              </dd>
            </div>
            <div>
              <dt className="text-sm text-[#c7d3dd]">Mission</dt>
              <dd className="mt-1 font-serif text-3xl font-semibold text-[#fbfaf7]">
                Impact
              </dd>
            </div>
          </dl>
        </div>

        <aside className="relative">
          <div className="rounded-[2rem] border border-white/[0.12] bg-white/[0.08] p-6 backdrop-blur-sm sm:p-8">
            <div className="flex items-center gap-5">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-white p-2 shadow-xl">
                <Image
                  src="/logo.png"
                  alt="ADA Students Union Logo"
                  width={256}
                  height={256}
                  priority
                  className="h-full w-full rounded-full object-contain"
                />
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#fbfaf7]">
                  ADASU-KNUST
                </p>
                <p className="mt-1 text-sm leading-6 text-[#c7d3dd]">
                  Official student body for Ada students at tertiary institutions in
                  Ghana.
                </p>
              </div>
            </div>
            <div className="mt-8 space-y-4 border-t border-white/[0.12] pt-6 text-sm text-[#d9e1e8]">
              <p className="flex justify-between gap-4">
                <span className="text-[#b8c7d3]">Community</span>
                <span>Strong student connections</span>
              </p>
              <p className="flex justify-between gap-4">
                <span className="text-[#b8c7d3]">Support</span>
                <span>Welfare &amp; advocacy</span>
              </p>
              <p className="flex justify-between gap-4">
                <span className="text-[#b8c7d3]">Growth</span>
                <span>Leadership &amp; development</span>
              </p>
            </div>
          </div>
        </aside>
      </div>
    </header>
  );
}
