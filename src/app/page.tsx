import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SkipLink } from "@/components/layout/SkipLink";
import { About } from "@/components/sections/About";
import { Achievements } from "@/components/sections/Achievements";
import { Architecture } from "@/components/sections/Architecture";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Resume } from "@/components/sections/Resume";
import { Skills } from "@/components/sections/Skills";
import { portfolio } from "@/data/portfolio";
import { getNavItems } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <SkipLink />
      <SiteHeader name={portfolio.profile.name} items={getNavItems()} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Architecture />
        <Achievements />
        <Education />
        <Resume />
        <Contact />
      </main>
      <SiteFooter name={portfolio.profile.name} location={portfolio.profile.location} />
    </>
  );
}
