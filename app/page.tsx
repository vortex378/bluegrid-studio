import Hero from "@/components/sections/Hero";
import Manifesto from "@/components/sections/Manifesto";
import Stats from "@/components/sections/Stats";
import MarqueeBand from "@/components/sections/MarqueeBand";
import Services from "@/components/sections/Services";
import Work from "@/components/sections/Work";
import Models from "@/components/sections/Models";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <Stats />
      <MarqueeBand />
      <Services />
      <Work />
      <Models />
      <Process />
      <Testimonials />
      <Pricing />
      <Faq />
      <FinalCta />
    </>
  );
}
