import React, { useState } from "react";
import Reveal from "./data";
import "../style/menu.css";

import KeyboardArrowLeftRoundedIcon from "@mui/icons-material/KeyboardArrowLeftRounded";
import KeyboardArrowRightRoundedIcon from "@mui/icons-material/KeyboardArrowRightRounded";
import SpaOutlinedIcon from "@mui/icons-material/SpaOutlined";

import menu1 from "../assets/menu/menu1.png";
import menu2 from "../assets/menu/menu2.png";
import menu3 from "../assets/menu/menu3.png";

const menuImages = [
  menu1,
  menu2,
  menu3,
];

function Menu() {
  const [currentPage, setCurrentPage] = useState(0);

  const nextSlide = () => {
    setCurrentPage((prev) =>
      prev === menuImages.length - 1 ? 0 : prev + 1
    );
  };

  const previousSlide = () => {
    setCurrentPage((prev) =>
      prev === 0 ? menuImages.length - 1 : prev - 1
    );
  };

  return (
    <section className="menu-section">
      <div className="menu-glow"></div>

      <Reveal>
        <div className="eyebrow">
          FROM THE MENU
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <h2 className="section-title display">
          Handcrafted with love. Made for every mood.
        </h2>
      </Reveal>

      <Reveal delay={0.16}>
        <div className="menu-divider">
          <span></span>
          <SpaOutlinedIcon />
          <span></span>
        </div>
      </Reveal>

      <Reveal delay={0.24}>
        <div className="menu-viewer">

          <button
            className="menu-arrow left"
            onClick={previousSlide}
            aria-label="Previous Menu Page"
          >
            <KeyboardArrowLeftRoundedIcon />
          </button>

          <div className="menu-image-wrapper">
            <img
              src={menuImages[currentPage]}
              alt={`DéjàBreww Menu ${currentPage + 1}`}
              className="menu-image"
            />
          </div>

          <button
            className="menu-arrow right"
            onClick={nextSlide}
            aria-label="Next Menu Page"
          >
            <KeyboardArrowRightRoundedIcon />
          </button>

        </div>
      </Reveal>

      <Reveal delay={0.32}>
        <div className="menu-pagination">

          {menuImages.map((_, index) => (
            <button
              key={index}
              className={
                currentPage === index
                  ? "dot active"
                  : "dot"
              }
              onClick={() => setCurrentPage(index)}
            />
          ))}

        </div>

        <p className="menu-counter">
          {currentPage + 1} / {menuImages.length}
        </p>
      </Reveal>

    </section>
  );
}

export default Menu;