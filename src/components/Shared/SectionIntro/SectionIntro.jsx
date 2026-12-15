import React from "react";
import "./SectionIntro.scss";
import Eyebrow from "@/components/UI/Eyebrow/Eyebrow";

/**
 * Renders a page header with an eyebrow, optional accent,
 * primary heading, introductory text, and divider.
 */
function SectionIntro({
  eyebrowText = "Placeholder",
  accent,
  title = "Our story.",
  lede = "placeholder text",
  divider = true,
  as: Heading = "h2",
}) {
  return (
    <div className="section-intro">
      <Eyebrow text={eyebrowText} rule className="section-into__eyebrow" />
      {accent && <p className="section-intro__accent" lang="bn">{accent}</p>}
      <Heading className="section-intro__title">{title}</Heading>
      <p className="section-intro__lede">{lede}</p>

      {divider && <hr className="section-intro__divider" />}
    </div>
  );
}

export default SectionIntro;
