import React from "react";
import "./TeamCard.scss";
import Eyebrow from "@/components/UI/Eyebrow/Eyebrow";
import { Image } from "lucide-react";

function TeamCard({ name = "Full Name", role = "role" }) {
  return (
    <article className="team-card">
      {/* <img src="" alt="" /> */}
      <div className="team-card__img-placeholder">
        <Image size={"1.75rem"} />
        <p>Portrait</p>
      </div>
      <div className="team-card__content">
        <h3 className="team-card__name">{name}</h3>

        <Eyebrow text={role} />
      </div>
    </article>
  );
}

export default TeamCard;
