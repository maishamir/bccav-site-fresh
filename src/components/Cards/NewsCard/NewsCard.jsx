import React from "react";
import "./NewsCard.scss";
import Eyebrow from "@/components/UI/Eyebrow/Eyebrow";
import { Image } from "lucide-react";
import LinkItem from "@/components/UI/LinkItem/LinkItem";

function NewsCard({
  newsDate = "Month DD, YYYY",
  title = "Story title",
  newsURL = "#",
}) {
  return (
    <article className="news-card">
      <div className="news-card__img-placeholder">
        <Image size={"1.75rem"} />
        <p>Story photo</p>
      </div>

      <Eyebrow text={newsDate} />
      <h3 className="news-card__title">{title}</h3>
      <LinkItem linkTarget={newsURL} />
    </article>
  );
}

export default NewsCard;
