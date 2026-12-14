import React from "react";
import "./PageHeader.scss"
import Eyebrow from "../Eyebrow/Eyebrow";

function PageHeader({
  eyebrowText = "Placeholder",
  accent,
  title = "Our story.",
  lede = "placeholder text",
}) {
  return (
    <section className="header">
      <Eyebrow text={eyebrowText} rule />
      {accent && <p className="header__accent">{accent}</p> }
      <h1 className="header__title">{title}</h1>
      <p className="header__lede">{lede}</p>

      <hr className="header__divider" />
    </section>
  );
}

export default PageHeader;
