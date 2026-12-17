import { Image } from "lucide-react";
import "./NewsFeatured.scss";
import Eyebrow from "@/components/UI/Eyebrow/Eyebrow";
import LinkItem from "@/components/UI/LinkItem/LinkItem";

function NewsFeatured() {
  return (
    <section className="news-featured">
      <div className="news-featured__img-placeholder">
        <Image size={"1.75rem"} />
        <p> Photo • flood relief drive</p>
      </div>

      <div className="news-featured__copy">
        <Eyebrow text="September 5, 2024"/>
        <h2 className="news-featured__title">Our community raised $6,000+ for Bangladesh flood relief.</h2>
        <p className="news-featured__text">
            BCCAV board and community members came together to donate more than $6,000 to support families affected by flooding in Bangladesh.
        </p>
        <LinkItem />
      </div>
    </section>
  );
}

export default NewsFeatured;
