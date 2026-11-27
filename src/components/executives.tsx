import Image from "next/image";
import { executives } from "@/data/site";

export function Executives() {
  return (
    <section id="executives" className="scroll-mt-24 bg-bg-alt">
      <div className="container-shell section-padding">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.32em] text-secondary uppercase">
              Leadership
            </p>
            <h2 className="mt-5 font-serif text-[clamp(2.2rem,5vw,3.75rem)] font-bold leading-[1.05] tracking-tight text-text">
              The people who carry the work forward.
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-text-muted lg:col-span-5">
            The executive team serving the KNUST chapter — representing Ada students with
            dedication, accountability, and care.
          </p>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {executives.map((ex) => (
            <article key={ex.name} className="group">
              <div className="relative overflow-hidden bg-surface-muted">
                <Image
                  src={ex.image}
                  alt={ex.alt}
                  width={600}
                  height={720}
                  className="aspect-[4/5] w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-primary-deep/20 to-transparent" />
              </div>
              <div className="pt-5">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-secondary uppercase">
                  {ex.role}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-text">
                  {ex.name}
                </h3>
                <p className="mt-1 text-sm text-text-muted">{ex.institution}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
