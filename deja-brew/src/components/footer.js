import React from "react";
import Reveal from "./data";
import logo from "../assets/logo.png";

import { Icon } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import DraftsIcon from '@mui/icons-material/Drafts';
import CallIcon from '@mui/icons-material/Call';

const find_us_features = [
  {
    icon: <InstagramIcon />,
    title: "Instagram",
    desc: "@deja_brew121",
    link: "https://www.instagram.com/deja_brew121?utm_source=qr&igsh=MWVueDUwa2s0bGZjbQ==",
  },
  {
    icon: <DraftsIcon />,
    title: "Email",
    desc: "hello@dejabreww.cafe",
    link: "mailto:hello@dejabreww.cafe"
  },
  {
    icon: <CallIcon />,
    title: "Phone",
    desc: "+91 9982266625",
    link: "tel:+919982266625"
  },
];

function Footer() {
  return (
    <footer id="visit" className="footer">
      <div className="footer-grid">
        <Reveal>
          <div>
            <img src={logo} alt="DéjàBreww Logo" className="footer-logo" />

            <p className="footer-brand">
              Deja Breww Cafe
              <br />
              <span>Sip · Relax · Repeat</span>
            </p>

            <p className="footer-address">
              Jaipur, Rajasthan - 302021
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div>
            <h5 className="footer-heading"> Opening Hours </h5>

            <p className="footer-text">
              Cafe: 8:00 AM – 11:00 PM
              <br />
              Co-working: 10:00 AM – 6:00 PM
              <br />
              Open Everyday
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div>
            <h5 className="footer-heading"> Find Us </h5>

            {find_us_features.map((feature, index) => (
                <div key={feature.title} className="footer-feature">
                  <Icon> {feature.icon} </Icon>
                  <a className="footer-text" href={feature.link} target="_blank" rel="noopener noreferrer">
                    {feature.desc}
                  </a>
                </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.18}>
          <div>
            <h5 className="footer-heading"> Location & Navigation </h5>
              <iframe
                title="DejaBreww Cafe Location on Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56928.85748383254!2d75.66073514863282!3d26.901794199999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db5007e1c19d9%3A0x49aed8590cf6a8e9!2sDeja%20Brew!5e0!3m2!1sen!2sin!4v1784456091941!5m2!1sen!2sin"
                style={{ width: "205px", height: "205px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
          </div>
        </Reveal>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} DeJa Breww Cafe & Co. - Sip. Relax. Repeat.
      </div>
    </footer>
  );
}

export default Footer;
