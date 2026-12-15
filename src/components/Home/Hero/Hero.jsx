import Button from "@/components/UI/Button/Button";
import SectionIntro from "@/components/Shared/SectionIntro/SectionIntro";
import StatBadge from "@/components/UI/StatBadge/StatBadge";
import { Image } from "lucide-react";
import "./Hero.scss";

function Hero() {
  return (
    <section className="home-hero">
      <div className="home-hero__content">
        <SectionIntro
          eyebrowText="Together, we belong"
          divider={false}
          title={
            <>
              Our roots.
              <span className="home-hero__highlight">Our rhythm.</span>
              Our home.
            </>
          }
          lede="A home for Bangladeshi culture, connection, and community on Vancouver Island."
        />
        <div className="home-hero__buttons">
          <Button />
          <Button text="Discover BCCAV" variant="secondary" arrow={false} />
        </div>
      </div>
      <div className="home-hero__img-placeholder">
        <Image size={"1.75rem"} />
        <p>Hero photo • BCCAV celebration</p>
        <div className="home-hero__stat">
          <StatBadge />
        </div>
      </div>
    </section>
  );
}

export default Hero;
