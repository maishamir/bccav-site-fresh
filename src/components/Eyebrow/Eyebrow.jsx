import React from "react";
import "./Eyebrow.scss";

function Eyebrow({ text = "placeholder", variant = "coral", rule = false, className = "" }) {
  return (
    <p className={`eyebrow eyebrow--${variant} ${className} ${rule ? "eyebrow--rule" : ""}`}>
      {text}
    </p>
  );
}

export default Eyebrow;
