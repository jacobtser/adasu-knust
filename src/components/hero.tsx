import Image from "next/image";
import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <header className="relative overflow-hidden bg-[linear-gradient(135deg,#2c3e50_0%,#1a2530_55%,#243b53_100%)] text-white">
      <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.35),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(52,152,219,0.35),transparent_30%),radial-gradient(circle_at_50%_80%,rgba(241,196,15,0.18),transparent_25%)]" />
      <div className="container-shell relative grid min-h-[88vh] items-center gap-10 py-24 md:grid-cols-[auto_1fr] md:py-28">
        <div className="mx-auto flex h-44 w-44 items-center justify-center rounded-full border-4 border-white/90 bg-white p-3 shadow-2xl md:mx-0 md:h-64 md:w-64">
          <Image
            src="/logo.png"
            alt="ADA Students Union Logo"
            width={512}
            height={512}
            priority
            className="h-full w-full rounded-full object-contain"
          />
        </div>
        <div className="text-center md:text-left">
          <p className="mb-4 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium tracking-wide text-white/90 backdrop-blur">
            KNUST Chapter • Ghana
          </p>
          <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            ADA Students Union
          </h1>
          <p className="mt-5 max-w-2xl font-accent text-lg text-white/85 sm:text-xl">
            Empowering Student Voices • Fostering Community • Driving Change
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row md:justify-start">
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-3.5 font-semibold text-white shadow-lg shadow-secondary/30 transition hover:-translate-y-0.5 hover:bg-accent"
            >
              Learn More <ArrowDown size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
