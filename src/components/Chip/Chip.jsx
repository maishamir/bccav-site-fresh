import React from "react";
import "./Chip.scss";

function Chip({ text = "All events" }) {
  return <button className="chip">{text}</button>;
}

export default Chip;
