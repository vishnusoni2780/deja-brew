import React from "react";
import Reveal from "./data";

function Story() {
  return (
    <section id="story" className="story">
      <div className="review-glow"></div>
      <Reveal>
        <div className="eyebrow">
          Our Story
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <h2 className="section-title display">
          Where great coffee meets <br />
          <span> meaningful work & lasting conversations.</span>
        </h2>
      </Reveal>

      <Reveal delay={0.16}>
        <p className="section-text">
          <b>DeJa Breww</b> is more than a café—it's a space to sip, create, connect, and unwind. <br />
          From handcrafted coffee and comforting bites to a calm co-working atmosphere, <br />
          we've created a place where ideas flow, friendships grow, and every visit feels worth coming back for.
        </p>
      </Reveal>
    </section>
  );
}

export default Story;
