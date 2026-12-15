import React from "react";

import "./Footer.scss";
import Eyebrow from "@/components/UI/Eyebrow/Eyebrow";
function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <Eyebrow text="Find your people" variant="marigold" />

          <h2 className="footer__title">
            BCCAV<span className="footer__decor">.</span>
          </h2>
          <p className="footer__description">
            Bangladesh Canada Cultural Association of Victoria &mdash;
            celebrating culture, connection, and community.
          </p>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          <div className="footer__column">
            <Eyebrow text="explore" variant="marigold" />
            <ul className="footer__list">
              <li className="footer__item">About</li>
              <li className="footer__item">Team</li>
              <li className="footer__item">Events</li>
              <li className="footer__item">News</li>
            </ul>
          </div>

          <div className="footer__column">
            <Eyebrow text="Get Involved" variant="marigold" />
            <ul className="footer__list">
              <li className="footer__item">Become a member</li>
              <li className="footer__item">Bangla School</li>
              <li className="footer__item">Resources</li>
              <li className="footer__item">Contact</li>
            </ul>
          </div>

          <div className="footer__column">
            <Eyebrow text="Stay Connected" variant="marigold" />
            <ul className="footer__list">
              <li className="footer__item">Facebook</li>
              <li className="footer__item">LinkedIn</li>
              <li className="footer__item">admin@bccav.ca</li>
              <li className="footer__item">250 • 686 • 0932</li>
            </ul>
          </div>
        </nav>
      </div>

      <hr className="footer__divider" />

      <div className="footer__bottom">
        <div className="footer__content">
          <p className="footer__copyright">
            &copy; 2026 BCCAV • Victoria, British Columbia
          </p>
          <p className="footer__acknowledgement">
            We gather on the traditional territories of the Lekwungen-speaking
            peoples, the Songhees, and Esquimalt Nations.
          </p>
        </div>
        <p className="footer__accent" lang="bn">
          বাংলাদেশ আমার হৃদয়
        </p>
      </div>
    </footer>
  );
}

export default Footer;
