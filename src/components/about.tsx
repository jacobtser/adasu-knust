import { GraduationCap, HeartHandshake, Users } from "lucide-react";
import { pillars } from "@/data/site";

const icons = {
  users: Users,
  heart: HeartHandshake,
  graduation: GraduationCap,
};

export function About() {
  return (
    <section id="about" className="section-padding bg-bg-alt scroll-mt-24">
      <div className="container-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
            Who We Are
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-text sm:text-4xl">
            About ADASU
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-secondary" />
          <p className="mt-6 text-lg leading-8 text-text-muted">
            The ADA Students Union is the official representative body for all students at
            tertiary institutions in Ghana. We work tirelessly to ensure students&apos;
            welfare, organize events, and serve as the bridge between students and a
            robust future.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pillars.map((p) => {
            const Icon = icons[p.icon];
            return (
              <div
                key={p.title}
                className="glass-card rounded-2xl p-8 text-center transition duration-300 hover:-translate-y-1"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary/12 text-secondary">
                  <Icon size={30} />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-text">
                  {p.title}
                </h3>
                <p className="mt-3 text-text-muted">{p.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
