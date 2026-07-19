import React from "react";
import Reveal from "./data";
import {
  FaGoogle,
  FaArrowRight,
  FaHeart,
  FaUsers,
  FaShieldAlt,
  FaStar,
} from "react-icons/fa";

function Reviews() {
  return (
    <section className="reviews">
      <div className="review-glow"></div>

      <Reveal>
        <div className="eyebrow"> Your review helps us grow </div>
      </Reveal>

      <Reveal delay={0.08}>
        <h2 className="section-title display">
          Loved your experience at <br />
          <span> DeJa Breww? </span>
        </h2>
      </Reveal>

      <Reveal delay={0.16}>
        <p className="section-text">
          Your kind words mean the world to us. <br />
          Share your experience and help others discover their new favourite coffee spot in Jaipur.
        </p>
      </Reveal>

      <Reveal delay={0.22}>
        <div className="rating-card">
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} />
            ))}
          </div>

          <p className="section-text">We'd love to hear from you.</p>
        </div>
      </Reveal>

      <Reveal delay={0.28}>
        <a
          href="https://maps.app.goo.gl/bHAAU25DdDXZQkKS7"
          target="_blank"
          rel="noopener noreferrer"
          className="review-button"
        >
          <FaGoogle />
          Leave a Google Review
          <FaArrowRight />
        </a>
      </Reveal>

      <Reveal delay={0.34}>
        <div className="review-features">
          <div>
            <FaShieldAlt />
            <span>It only takes a minute</span>
          </div>

          <Reveal delay={0.34}>
            <div className="arch-divider" />
          </Reveal>

          <div>
            <FaHeart />
            <span>Your feedback matters</span>
          </div>

          <Reveal delay={0.34}>
            <div className="arch-divider" />
          </Reveal>

          <div>
            <FaUsers />
            <span>Help our community grow</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default Reviews;