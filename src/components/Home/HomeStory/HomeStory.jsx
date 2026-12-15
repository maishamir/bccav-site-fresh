import Eyebrow from "@/components/UI/Eyebrow/Eyebrow";
import Button from "@/components/UI/Button/Button";
import "./HomeStory.scss";
import { Image } from "lucide-react";

function Story() {
  return (
    <section className="home-story whole-width">
      <div className="home-story__img-placeholder">
        <Image size={"1.75rem"} />
        <p>Photo • members at a community day</p>
      </div>

      <div className="home-story__copy">
        <Eyebrow rule text="Our Story" variant="marigold" />
        <p className="home-story__accent" lang="bn">
          আমাদের গল্প
        </p>

        <h2 className="home-story__title">
          Building a bridge between{" "}
          <span className="home-story__title--accent">heritage</span> and home.
        </h2>
        <p className="home-story__body">
          BCCAV brings people together to share the colour, warmth, and spirit
          of Bangladesh. From family celebrations to cultural learning, we
          create space for every generation to connect.
        </p>

        <Button variant="inverse" text="More about BCCAV" />
      </div>
    </section>
  );
}

export default Story;
