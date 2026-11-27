import Image from "next/image";
import { GraduationCap, HeartHandshake, Users } from "lucide-react";
import { pillars } from "@/data/site";

const icons = {
  users: Users,
  heart: HeartHandshake,
  graduation: GraduationCap,
};

export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-bg">
      <div className="container-shell section-padding">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.32em] text-secondary uppercase">
              Who we are
            </p>
            <h2 className="mt-5 font-serif text-[clamp(2.2rem,5vw,3.75rem)] font-bold leading-[1.05] tracking-tight text-text">
              A union built for students, culture, and community.
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-8 text-text-muted">
              The ADA Students Union is the official representative body for all students
              at tertiary institutions in Ghana. We work tirelessly to ensure
              students&apos; welfare, organize events, and serve as the bridge between
              students and a robust future.
            </p>
            <div className="mt-10 flex items-center gap-4">
              <div className="h-px w-12 bg-gold" />
              <p className="font-accent text-base italic text-text-muted">
                Empowering voices. Fostering community. Driving change.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative overflow-hidden border border-border bg-surface-muted">
              <Image
                src="/images/3.jpg"
                alt="ADASU community outreach"
                width={1400}
                height={900}
                className="h-[280px] w-full object-cover sm:h-[360px] lg:h-[420px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/35 via-transparent to-transparent" />
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-0 border-t border-border md:grid-cols-3">
          {pillars.map((p, i) => {
            const Icon = icons[p.icon];
            return (
              <article
                key={p.title}
                className={`py-10 md:px-8 md:py-12 ${i !== 0 ? "border-t border-border md:border-t-0 md:border-l" : ""} ${i === 0 ? "md:pl-0" : ""} ${i === pillars.length - 1 ? "md:pr-0" : ""}`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                  <span className="text-xs font-semibold tracking-[0.2em] text-text-muted uppercase">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-serif text-2xl font-semibold text-text">
                  {p.title}
                </h3>
                <p className="mt-3 max-w-sm text-base leading-7 text-text-muted">
                  {p.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
