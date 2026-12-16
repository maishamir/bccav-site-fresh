import SectionIntro from "@/components/Shared/SectionIntro/SectionIntro";
import "./About.scss";
import AboutIntro from "@/components/Pages/About/AboutIntro/AboutIntro";
import AboutMission from "@/components/Pages/About/AboutMission/AboutMission";
import AboutValues from "@/components/Pages/About/AboutValues/AboutValues";
import AboutHistory from "@/components/Pages/About/AboutHistory/AboutHistory";
import CTABand from "@/components/Shared/CTABand/CTABand";

function About() {
  return (
    <section className="about container">
      <SectionIntro
        eyebrowText="About BCCAV"
        accent="আমাদের গল্প"
        title="Our story."
        lede="A non-profit, non-political, and non-religious organization celebrating Bangladeshi and Canadian culture in Victoria and across Vancouver Island."
      />

      <AboutIntro />
      <AboutMission />
      <AboutValues />
      <AboutHistory />
      <div className="wide-inset">
        <CTABand />
      </div>
    </section>
  );
}

export default About;
