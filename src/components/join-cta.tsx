import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";

export function JoinCta() {
  return (
    <section className="relative overflow-hidden bg-primary-deep text-[#f4f1ea]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(31,126,168,0.25),transparent_55%)]" />
      <div className="relative container-shell py-20 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-[0.32em] text-[#d4c49a] uppercase">
              Be part of it
            </p>
            <h2 className="mt-5 font-serif text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#fbf8f2]">
              Join a community that represents you, supports you, and grows with you.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#cfdbe4]">
              Whether you&apos;re a new or continuing Ada student at KNUST, ADASU is your
              home for connection, advocacy, and opportunity.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
            <a
              href={siteConfig.whatsappCommunityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-7 py-3.5 font-semibold text-white transition hover:bg-[#176682]"
            >
              Join the community <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-3.5 font-semibold text-[#fbf8f2] transition hover:bg-white/10"
            >
              Talk to us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
