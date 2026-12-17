import React from "react";
import "./Button.scss";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

/*
 * text — Button label. Defaults to "Explore upcoming events".
 * arrow — Shows an up-right arrow by default. Set to false to hide it.
 *
 * Button variants
 *
 * primary   — Solid teal for the main action (default).
 * secondary — Outlined for less prominent actions.
 * accent    — Solid coral for actions that need extra attention.
 * inverse   — Light background for use on dark sections.
 */
function Button({
  text = "Explore upcoming events",
  variant = "primary",
  arrow = true,
  toURL = "#",
  href,
}) {
  if (toURL) {
    return (
      <Link href={toURL} className={`button button--${variant}`}>
        {text}
        <ArrowUpRight
          size={"1rem"}
          className={`${arrow ? "button__arrow" : "button__arrow--hidden"}`}
        />
      </Link>
    );
  } else if (href) {
    return (
      <a
        className={`button button--${variant}`}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {text}
        <ArrowUpRight
          size={"1rem"}
          className={`${arrow ? "button__arrow" : "button__arrow--hidden"}`}
        />
      </a>
    );
  } else {
    return (
      <button type="button" className={`button button--${variant}`}>
        {text}
        <ArrowUpRight
          size={"1rem"}
          className={`${arrow ? "button__arrow" : "button__arrow--hidden"}`}
        />
      </button>
    );
  }
}

export default Button;
