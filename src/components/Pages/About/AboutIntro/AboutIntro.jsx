import { Image } from "lucide-react";
import "./AboutIntro.scss";

function AboutIntro() {
  return (
    <section className="about-intro">
      <div className="about-intro__img-placeholder">
        <Image />
        <p>Photo • community gathering</p>
      </div>

      <div className="about-intro__copy">
        <h1 className="about-intro__title">
          Rooted in Bangladesh, at home on the Island.
        </h1>
        <div className="about-intro__text">
          <p>
            BCCAV is dedicated to preserving, promoting, and celebrating
            Bangladeshi and Canadian cultural values. We run cultural,
            educational, and social programs for Bangladeshi Canadians and
            international students.
          </p>
          <p>
            Whether you were born here, just arrived, or are studying on the
            Island, there is a place for you in this community.
          </p>
        </div>
      </div>
    </section>
  );
}

export default AboutIntro;
