import React from "react";
import "./EventCard.scss";
import Eyebrow from "@/components/UI/Eyebrow/Eyebrow";
import { ArrowUpRight } from "lucide-react";

function EventCard({
  day = 21,
  month = "feb",
  title = "International Mother Language Day",
  desc = "A meaningful evening honouring language and heritage.",
  inverse = false,
  category = "Community Event",
}) {
  return (
    <article className={`event-card ${inverse ? "event-card--inverse" : ""}`}>
      <div className="event-card__meta">
        <p className="event-card__date">
          <span className="event-card__day">{day} </span>
          <span className="event-card__month">{month}</span>
        </p>
        <Eyebrow text={category} variant={`${inverse ? "inverse" : ""}`} />
      </div>

      <div className="event-card__body">
        <h3 className="event-card__title">{title}</h3>
        <p className="event-card__description">{desc}</p>
      </div>
      <a href="#" className="event-card__link">
        Learn more
        <ArrowUpRight size={"1rem"} />
      </a>
    </article>
  );
}

export default EventCard;
