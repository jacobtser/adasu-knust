import Image from "next/image";
import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <header className="relative isolate overflow-hidden bg-[#182635] text-white">
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('/images/1.jpg')" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(115deg,rgba(24,38,53,0.96)_20%,rgba(26,47,68,0.88)_55%,rgba(44,62,80,0.78)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-bg to-transparent" />

      <div className="container-shell grid min-h-[92svh] items-end gap-10 pb-16 pt-28 md:grid-cols-[1fr_auto] md:items-center md:pb-24 md:pt-32">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-white/80 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            ADA Students’ Union • KNUST Chapter
          </p>
          <h1 className="mt-6 font-serif text-[clamp(2.7rem,8vw,5.6rem)] font-bold leading-[0.95] tracking-tight text-white">
            Rooted in Ada.
            <span className="block text-secondary">Rising at KNUST.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/78 sm:text-lg sm:leading-8">
            The official representative body for Ada students in tertiary institutions
            across Ghana — building community, championing student welfare, and driving
            impact from campus to home.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-7 py-3.5 font-semibold text-white shadow-lg shadow-secondary/25 transition hover:-translate-y-0.5 hover:bg-accent"
            >
              Discover ADASU <ArrowDown size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-3.5 font-semibold text-white/90 transition hover:bg-white/10 hover:text-white"
            >
              Get in touch
            </a>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-6 text-sm text-white/75 sm:max-w-lg">
            <div>
              <p className="font-serif text-2xl font-semibold text-white">6</p>
              <p className="mt-1">Executive officers</p>
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-white">3</p>
              <p className="mt-1">Core pillars</p>
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-white">1</p>
              <p className="mt-1">United community</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm md:mx-0">
          <div
            className="absolute -inset-4 rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-sm"
            aria-hidden="true"
          />
          <div className="relative rounded-[1.75rem] border border-white/15 bg-white/10 p-6 backdrop-blur-md">
            <div className="mx-auto flex h-44 w-44 items-center justify-center rounded-full border-4 border-white/90 bg-white p-3 shadow-2xl sm:h-52 sm:w-52">
              <Image
                src="/logo.png"
                alt="ADA Students Union Logo"
                width={512}
                height={512}
                priority
                className="h-full w-full rounded-full object-contain"
              />
            </div>
            <p className="mt-6 text-center font-serif text-xl font-semibold text-white">
              ADA Students Union
            </p>
            <p className="mt-1 text-center text-sm text-white/70">
              Empowering student voices, fostering community, driving change.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
