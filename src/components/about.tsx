import { GraduationCap, HeartHandshake, Users } from "lucide-react";
import { pillars } from "@/data/site";

const icons = {
  users: Users,
  heart: HeartHandshake,
  graduation: GraduationCap,
};

export function About() {
  return (
    <section id="about" className="section-padding bg-bg scroll-mt-24">
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-secondary uppercase">
              Who we are
            </p>
            <h2 className="mt-4 font-serif text-4xl font-bold leading-tight tracking-tight text-text sm:text-5xl">
              A union built for students, culture, and community.
            </h2>
            <div className="mt-6 h-px w-16 bg-gold" />
            <p className="mt-6 max-w-xl text-lg leading-8 text-text-muted">
              The ADA Students Union is the official representative body for all students
              at tertiary institutions in Ghana. We work tirelessly to ensure
              students&apos; welfare, organize events, and serve as the bridge between
              students and a robust future.
            </p>
          </div>

          <div className="grid gap-px bg-border sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 sm:border sm:border-border">
            {pillars.map((p) => {
              const Icon = icons[p.icon];
              return (
                <article key={p.title} className="bg-surface p-7 sm:p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                    <Icon size={24} strokeWidth={1.8} />
                  </div>
                  <h3 className="mt-6 font-serif text-2xl font-semibold text-text">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-text-muted">
                    {p.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
