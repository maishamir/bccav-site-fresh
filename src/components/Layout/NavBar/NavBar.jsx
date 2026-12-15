"use client";

import "./NavBar.scss";
import logo from "@/assets/bccav-horizontal-colour.svg";
import Button from "@/components/UI/Button/Button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { menuLinks } from "@/data/menuLinks";
import { useState } from "react";
import { TextAlignJustify, X } from "lucide-react";

function NavBar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const exploreLinks = menuLinks.filter((link) => link.category === "explore");
  const communityLinks = menuLinks.filter(
    (link) => link.category === "community",
  );

  return (
    <nav className="nav-bar">
      <Link href="/" className="nav-bar__logo">
        <img src={logo.src} alt="BCCAV logo" className="nav-bar__logo-image" />
      </Link>

      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="nav-bar__menu-button"
      >
        {isMenuOpen ? (
          <X size={"1.25rem"} color="#123c3a" />
        ) : (
          <TextAlignJustify size={"1.25rem"} color="#123c3a" />
        )}
      </button>

      <nav
        className={`nav-bar__links ${isMenuOpen ? "nav-bar__links--open" : ""}`}
      >
        <p className="nav-bar__category">Explore</p>
        {exploreLinks.map((link) => {
          return (
            <Link
              key={link.id}
              href={link.url}
              className={`nav-bar__item${pathname === link.url ? " active" : ""}`}
              aria-current={pathname === link.url ? "page" : undefined}
            >
              <div className="nav-bar__icon">
                <link.icon color="#123c3a" size={"1.125rem"} />
              </div>
              {link.title}
            </Link>
          );
        })}
        <hr />
        <p className="nav-bar__category">Community</p>
        {communityLinks.map((link) => {
          return (
            <Link
              key={link.id}
              href={link.url}
              className={`nav-bar__item${pathname === link.url ? " active" : ""}`}
              aria-current={pathname === link.url ? "page" : undefined}
            >
              <div className="nav-bar__icon">
                <link.icon color="#123c3a" />
              </div>
              {link.title}
            </Link>
          );
        })}
        <Button text="Become a member" variant="accent" toURL="/join-us" />
      </nav>

      <nav className="nav-bar__links nav-bar__links--desktop">
        {menuLinks.map((link) => {
          return (
            <Link
              key={link.id}
              href={link.url}
              className={`nav-bar__item${pathname === link.url ? " active" : ""}`}
              aria-current={pathname === link.url ? "page" : undefined}
            >
              {link.title}
            </Link>
          );
        })}
      </nav>

      <div className="nav-bar__cta">
        <Button text="Become a member" variant="accent" toURL="/join-us" />
      </div>
    </nav>
  );
}

export default NavBar;
