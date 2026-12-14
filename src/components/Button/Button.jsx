import React from "react";
import "./Button.scss";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

function Button({
  text = "Explore upcoming events",
  variant = "primary",
  arrow = true,
  toURL,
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
