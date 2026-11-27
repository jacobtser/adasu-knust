import { About } from "@/components/about";
import { AdasuAI } from "@/components/adasu-ai";
import { BackToTop } from "@/components/back-to-top";
import { Contact } from "@/components/contact";
import { Executives } from "@/components/executives";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Outreach } from "@/components/outreach";
import { SiteNav } from "@/components/site-nav";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <About />
        <Executives />
        <Outreach />
        <Contact />
      </main>
      <Footer />
      <AdasuAI />
      <BackToTop />
    </>
  );
}
