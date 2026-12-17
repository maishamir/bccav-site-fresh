import SectionIntro from "@/components/Shared/SectionIntro/SectionIntro";
import "./Events.scss";
import Upcoming from "@/components/Pages/Events/Upcoming/Upcoming";
import Past from "@/components/Pages/Events/Past/Past";
import CTABand from "@/components/Shared/CTABand/CTABand";

function Events() {
  return (
    <section className="events container">
      <SectionIntro
        eyebrowText={"What's On"}
        title={"Events."}
        lede={
          "Festivals, potlucks, and gatherings throughout the year. Everyone is welcome."
        }
      />
      <Upcoming />
      <Past />
      <div className="wide-inset">
        <CTABand />
      </div>
    </section>
  );
}

export default Events;
