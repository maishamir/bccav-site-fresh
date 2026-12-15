import "./AboutValues.scss";
import Eyebrow from "@/components/UI/Eyebrow/Eyebrow";
import { values } from "@/data/values";

function ValueItem({ title, desc }) {
  return (
    <div className="value-item">
      <h3 className="value-item__title">{title}</h3>
      <p className="value-item__desc">{desc}</p>
    </div>
  );
}

function AboutValues() {
  return (
    <section className="about-values whole-width">
      <div className="about-values__intro">
        <Eyebrow text="Who we are" rule variant="marigold" />
        <h2 className="about-values__title">Open to everyone.</h2>
      </div>

      <div className="about-values__items">
        {values.map((val) => {
          return <ValueItem key={val.id} title={val.title} desc={val.desc} />;
        })}
      </div>
    </section>
  );
}

export default AboutValues;
