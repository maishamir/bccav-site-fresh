import React from "react";
import "./NewsCard.scss";
import Eyebrow from "@/components/UI/Eyebrow/Eyebrow";
import { ArrowUpRight, Image } from "lucide-react";

function NewsCard({ newsDate = "Month DD, YYYY", title = "Story title" }) {
  return (
    <article className="news-card">
      <div className="news-card__img-placeholder">
        <Image size={"1.75rem"} />
        <p>Story photo</p>
      </div>

      <Eyebrow text={newsDate} />
      <h3 className="news-card__title">{title}</h3>
      <a href="#" className="news-card__link">
        Read more <ArrowUpRight size={"1rem"} />
      </a>
    </article>
  );
}

export default NewsCard;
