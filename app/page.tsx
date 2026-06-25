import { About } from "@/components/sections/About";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Location } from "@/components/sections/Location";
import { OpeningHours } from "@/components/sections/OpeningHours";
import { Services } from "@/components/sections/Services";

/** Design.md §15 – Sektionsreihenfolge */
export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <Gallery />
      <OpeningHours />
      <Location />
      <ContactCTA />
    </>
  );
}
