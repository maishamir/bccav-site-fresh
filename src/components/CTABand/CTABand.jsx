import React from "react";
import "./CTABand.scss";
import Button from "@/components/UI/Button/Button";
import Eyebrow from "@/components/UI/Eyebrow/Eyebrow";

function CTABand() {
  return (
    <section className="cta-band">
      <Eyebrow text="There's a place for you here" variant="light" />
      <h2 className="cta-band__title">
        Keep our culture close. Join the community.
      </h2>
      <p className="cta-band__text">
        Membership is your invitation to celebrate, contribute and build the
        next chapter of BCCAV together.
      </p>
      <div className="cta-band__cta">
        <Button text="Become a BCCAV member" variant="inverse" />
      </div>
    </section>
  );
}

export default CTABand;
