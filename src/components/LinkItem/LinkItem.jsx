import { ArrowUpRight } from "lucide-react";
import "./LinkItem.scss";
import React from "react";

function LinkItem({linkTarget = "#", text="Read more"}) {
  return (
    <a href={linkTarget} className="link-item">
      {text} <ArrowUpRight size={"1rem"} />
    </a>
  );
}

export default LinkItem;
