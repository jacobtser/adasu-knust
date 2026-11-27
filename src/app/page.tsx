import { About } from "@/components/about";
import { AdasuAI } from "@/components/adasu-ai";
import { BackToTop } from "@/components/back-to-top";
import { Contact } from "@/components/contact";
import { Executives } from "@/components/executives";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { JoinCta } from "@/components/join-cta";
import { Outreach } from "@/components/outreach";
import { Reveal } from "@/components/reveal";
import { SiteNav } from "@/components/site-nav";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Reveal>
          <About />
        </Reveal>
        <Reveal>
          <Executives />
        </Reveal>
        <Reveal>
          <Outreach />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
        <Reveal>
          <JoinCta />
        </Reveal>
      </main>
      <Footer />
      <AdasuAI />
      <BackToTop />
    </>
  );
}
