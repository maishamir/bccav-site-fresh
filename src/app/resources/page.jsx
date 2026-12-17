import SectionIntro from "@/components/Shared/SectionIntro/SectionIntro";
import "./Resources.scss";
import ResourcesList from "@/components/Pages/Resources/ResourcesList";
import CTABand from "@/components/Shared/CTABand/CTABand";

function Resources() {
  return (
    <section className="resources container">
      <SectionIntro
        eyebrowText={"For Newcomers & Students"}
        title={"Resources."}
        lede={
          "New to Victoria? These are the places our members turn to first, from finding a home to getting your health card."
        }
      />
      <ResourcesList />

      <div className="wide-inset">
        <CTABand />
      </div>
    </section>
  );
}

export default Resources;
