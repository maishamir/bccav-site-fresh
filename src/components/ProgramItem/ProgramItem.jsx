import React from "react";
import "./ProgramItem.scss";

function ProgramItem({
  num = 0,
  title = "Cultural celebrations",
  desc = "From Pohela Boishakh to Victory Day, we honour the occasions that connect us.",
}) {
  return (
    <article className="program-item">
      <span className="program-item__number" aria-hidden="true">
        {num < 10 ? "0" : ""}{num}
      </span>
      <h3 className="program-item__title">{title}</h3>
      <p className="program-item__desc">{desc}</p>
    </article>
  );
}

export default ProgramItem;