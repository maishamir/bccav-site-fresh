import SectionIntro from "@/components/Shared/SectionIntro/SectionIntro";
import ProgramItem from "@/components/Shared/ProgramItem/ProgramItem";
import { missions } from "@/data/missions";
import "./AboutMission.scss";

function AboutMission() {
  return (
    <section className="about-mission whole-width">
      <SectionIntro
        eyebrowText="Our Mission"
        accent="আমাদের উদ্দেশ্য"
        title="What we work towards."
        titleClassName="about-mission__title"
        divider={false}
        sectionClassName = "about-mission__section-intro"
      />

      <div className="about-mission__grid">
        {missions.map((mission, index) => (
          <ProgramItem
            key={mission.id}
            num={index + 1}
            title={mission.title}
            desc={mission.desc}
          />
        ))}
      </div>
    </section>
  );
}

export default AboutMission;
