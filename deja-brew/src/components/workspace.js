import React from "react";
import Reveal from "./data";
import { Icon } from '@mui/material';
import WifiIcon from '@mui/icons-material/Wifi';
import ElectricalServicesIcon from '@mui/icons-material/ElectricalServices';
import CoffeeIcon from '@mui/icons-material/Coffee';
import ChairAltIcon from '@mui/icons-material/ChairAlt';

const features = [
  {
    icon: <WifiIcon />,
    title: "High-Speed Wi-Fi",
    desc: "Fast, stable, and always on - built for deadlines, not buffering.",
  },
  {
    icon: <ElectricalServicesIcon />,
    title: "Power Outlets",
    desc: "A socket at every seat, so your laptop never taps out before you do.",
  },
  {
    icon: <CoffeeIcon />,
    title: "Great Coffee & Food",
    desc: "Slow-brewed coffee and an honest menu, made to keep you fuelled.",
  },
  {
    icon: <ChairAltIcon />,
    title: "Comfortable Seating",
    desc: "Soft light, low music, and chairs made for long, unhurried hours.",
  },
];

function Workspace() {
  return (
    <section id="workspace" className="workspace">
      <div className="workspace-header">
        <Reveal>
          <div className="eyebrow"> Co-Working Space </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="section-title display"> Your perfect mid-day workspace </h2>
        </Reveal>

        <Reveal delay={0.16}>
          <div className="workspace-hours"> Co-working Hours · 10:00 AM - 6:00 PM · Everyday </div>
        </Reveal>
      </div>

      <div className="workspace-grid">
        {features.map((feature, index) => (
          <Reveal key={feature.title} delay={index * 0.06}>
            <div className="feature-card">
              <Icon> {feature.icon} </Icon>

              <h3 className="feature-title display"> {feature.title} </h3>

              <p className="feature-description"> {feature.desc} </p>
            </div>
          </Reveal>
        ))}
      </div>
      
      <div className="workspace-reserve">
        <a href="/reservation" className="btn-primary btn-small">
          Book your Space
        </a>
      </div>
      

    </section>
  );
}

export default Workspace;
