import Image from "next/image";
import { executives } from "@/data/site";

export function Executives() {
  return (
    <section id="executives" className="section-padding bg-bg-alt scroll-mt-24">
      <div className="container-shell">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.24em] text-secondary uppercase">
            Leadership
          </p>
          <h2 className="mt-4 font-serif text-4xl font-bold tracking-tight text-text sm:text-5xl">
            Meet the executive team
          </h2>
          <p className="mt-5 text-lg leading-8 text-text-muted">
            The people serving the KNUST chapter and representing ADA students with
            dedication and integrity.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {executives.map((ex) => (
            <article
              key={ex.name}
              className="group border border-border bg-surface p-6 transition hover:-translate-y-1 hover:shadow-[var(--shadow)]"
            >
              <div className="flex items-center gap-4">
                <Image
                  src={ex.image}
                  alt={ex.alt}
                  width={88}
                  height={88}
                  className="h-20 w-20 rounded-full object-cover ring-2 ring-border group-hover:ring-secondary/40"
                />
                <div className="min-w-0">
                  <h3 className="font-serif text-xl font-semibold leading-snug text-text">
                    {ex.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-secondary">{ex.role}</p>
                  <p className="text-sm text-text-muted">{ex.institution}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
