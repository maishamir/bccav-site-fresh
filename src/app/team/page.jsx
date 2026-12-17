import SectionIntro from "@/components/Shared/SectionIntro/SectionIntro";
import "./Team.scss";
import TeamExecs from "@/components/Pages/Team/TeamExecs/TeamExecs";
import TeamLeads from "@/components/Pages/Team/TeamLeads/TeamLeads";
import CTABand from "@/components/Shared/CTABand/CTABand";

function Team() {
  return (
    <section className="team container">
        <SectionIntro eyebrowText={"Excecutive Committee 2025-2026"} accent={"আমাদের সমিতি"} title={"Our team."} lede={"Volunteers from many backgrounds who share a commitment to our heritage, and who keep the community connected, informed, and engaged across Vancouver Island."}/>
        <TeamExecs />
        <TeamLeads />
        <div className="wide-inset">
          <CTABand />
        </div>
    </section>
  )
}

export default Team