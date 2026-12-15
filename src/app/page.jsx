import "./Home.scss";
import MarqueeStrip from "@/components/MarqueeStrip/MarqueeStrip";
import Events from "@/components/Home/HomeEvents/HomeEvents";
import Hero from "@/components/Home/Hero/Hero";
import HomeStory from "@/components/Home/HomeStory/HomeStory";

export default function Home() {
  return (
    <section className="home container">
      <Hero />

      <MarqueeStrip />

      <Events />

      <HomeStory />
    </section>
  );
}
