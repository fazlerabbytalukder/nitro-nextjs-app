import { flavours } from "@/data/flavours";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CanJourney from "@/components/journey/CanJourney";
import Hero from "@/components/sections/Hero";
import Story from "@/components/sections/Story";
import Lineup from "@/components/sections/Lineup";
import Fuel from "@/components/sections/Fuel";
import Marquee from "@/components/sections/Marquee";
import Gallery from "@/components/sections/Gallery";
import FinalCta from "@/components/sections/FinalCta";

export default function HomePage() {
  const featured = flavours.find((flavour) => flavour.featured) ?? flavours[0];

  return (
    <>
      <Navbar />

      <main>
        {/* the can's journey ends when it lands in the lineup */}
        <CanJourney flavour={featured}>
          <Hero />
          <Story />
          <Lineup flavours={flavours} featuredId={featured.id} />
        </CanJourney>

        {/* kept outside CanJourney so their pin spacing can't shift the can slots */}
        <Fuel flavour={featured} />
        <Marquee />
        <Gallery flavours={flavours} />
        <FinalCta flavours={flavours} featuredId={featured.id} />
      </main>

      <Footer flavours={flavours} />
    </>
  );
}
