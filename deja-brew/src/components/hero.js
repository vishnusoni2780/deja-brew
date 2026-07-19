import React from "react";
import Reveal from "./data";
import logo from "../assets/logo.png";

function Hero() {
  return (
    <header className="hero">
      <div className="grain" />

      <Reveal delay={0.1}>
        <div className="hero-logo">
          <img src={logo} alt="DéjàBreww Logo" className="hero-logo-icon" />
        </div>
      </Reveal>

      <Reveal delay={0.18}>
        <h1 className="hero-title">
          Sip. Relax. <span>Repeat.</span>
        </h1>
      </Reveal>

      <Reveal delay={0.26}>
        <p className="hero-description">
          A cozy corner in the Pink City where handcrafted coffee, focused work, and meaningful conversations come together.
        </p>
      </Reveal>

      <Reveal delay={0.34}>
        <div className="hero-actions">
          <a href="#visit" className="btn-primary">
            VISIT US
          </a>

          <a href="\menu" className="btn-ghost">
            See the Menu
          </a>
        </div>
      </Reveal>

      <Reveal delay={0.5}>
        <div className="hero-divider">
          <div className="arch-divider" />
        </div>
      </Reveal>
    </header>
  );
}

export default Hero;
