import React from "react";
import "./SectionIntro.scss";
import Eyebrow from "@/components/UI/Eyebrow/Eyebrow";

/**
 * Renders a page header with an eyebrow, optional accent,
 * primary heading, introductory text, and divider.
 */
function SectionIntro({
  eyebrowText,
  accent,
  title,
  lede,
  divider = true,
  as: Heading = "h2",
  titleClassName = "",
  sectionClassName = ""
}) {
  return (
    <div className={`section-intro ${sectionClassName}`}>
      <Eyebrow text={eyebrowText} rule className="section-intro__eyebrow" />
      {accent && <p className="section-intro__accent" lang="bn">{accent}</p>}
      <Heading className={`section-intro__title ${titleClassName}`}>
        {title}
      </Heading>
      {lede && <p className="section-intro__lede">{lede}</p>}

      {divider && <hr className="section-intro__divider" />}
    </div>
  );
}

export default SectionIntro;
