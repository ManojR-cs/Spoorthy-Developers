import { AboutUs } from "@/components/sections/AboutUs";
import { ContactEnquiry } from "@/components/sections/ContactEnquiry";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Infrastructure } from "@/components/sections/Infrastructure";
import { NewsUpdates } from "@/components/sections/NewsUpdates";
import { OurExpertise } from "@/components/sections/OurExpertise";
import { OurJourney } from "@/components/sections/OurJourney";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { ScrollRevealOrchestrator } from "@/components/motion/ScrollRevealOrchestrator";

export default function Home() {
  return (
    <>
      <main className="overflow-x-clip">
        <Hero />
        <AboutUs />
        <OurJourney />
        <OurExpertise />
        {/* Featured Projects intentionally hidden until genuine project assets and details arrive */}
        <Infrastructure />
        <WhyChoose />
        <Gallery />
        <NewsUpdates />
        <ContactEnquiry />
      </main>
      <ScrollRevealOrchestrator />
    </>
  );
}
