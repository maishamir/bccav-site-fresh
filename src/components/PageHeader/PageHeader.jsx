import React from "react";
import "./PageHeader.scss";
import Eyebrow from "../Eyebrow/Eyebrow";

/**
 * Renders a page header with an eyebrow, optional accent,
 * primary heading, introductory text, and divider.
 */
function PageHeader({
  eyebrowText = "Placeholder",
  accent,
  title = "Our story.",
  lede = "placeholder text",
  divider = true
}) {
  return (
    <section className="header">
      <Eyebrow text={eyebrowText} rule />
      {accent && <p className="header__accent">{accent}</p>}
      <h1 className="header__title">{title}</h1>
      <p className="header__lede">{lede}</p>

      {divider && <hr className="header__divider" />}
    </section>
  );
}

export default PageHeader;
