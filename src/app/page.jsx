import "./Home.scss";
import MarqueeStrip from "@/components/MarqueeStrip/MarqueeStrip";
import Events from "@/components/Home/HomeEvents/HomeEvents";
import Hero from "@/components/Home/Hero/Hero";
import HomeStory from "@/components/Home/HomeStory/HomeStory";
import HomePrograms from "@/components/Home/HomePrograms/HomePrograms";
import CTABand from "@/components/CTABand/CTABand";

export default function Home() {
  return (
    <section className="home container">
      <Hero />

      <MarqueeStrip />

      <Events />

      <HomeStory />
      <HomePrograms />
      <div className="wide-inset">
        <CTABand />
      </div>
    </section>
  );
}
