import React, { useEffect, useRef, useState } from "react";

/**
 * DejaBreww Café & Co. — Landing Page
 * Jaipur | Brew · Sip · Relax
 *
 * Design signature: the "jharokha arch" — a nod to Jaipur's iconic
 * sandstone window architecture — recurs as the frame for the logo,
 * feature cards, menu cards and the review panel.
 */

const ARCH = "50% 50% 0 0 / 38% 38% 0 0"; // reusable arch radius

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : "translateY(22px)",
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function ArchIcon({ children }) {
  return (
    <div
      style={{
        width: 64,
        height: 64,
        borderRadius: ARCH,
        border: "1.5px solid #C9A227",
        background:
          "linear-gradient(180deg, rgba(201,162,39,0.14) 0%, rgba(201,162,39,0.02) 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 24,
        color: "#E4C77E",
        margin: "0 auto 18px",
        flexShrink: 0,
      }}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nav = [
    { label: "Story", href: "#story" },
    { label: "Workspace", href: "#workspace" },
    { label: "Menu", href: "#menu" },
    { label: "Visit", href: "#visit" },
  ];

  const features = [
    { icon: "\u25E4\u25E4", title: "High-Speed Wi-Fi", desc: "Fast, stable, and always on — built for deadlines, not buffering." },
    { icon: "\u21AF", title: "Power Outlets", desc: "A socket at every seat, so your laptop never taps out before you do." },
    { icon: "\u2615", title: "Great Coffee & Food", desc: "Slow-brewed coffee and an honest menu, made to keep you fuelled." },
    { icon: "\u2593", title: "Comfortable Seating", desc: "Soft light, low music, and chairs made for long, unhurried hours." },
  ];

  const menu = [
    { name: "Filter Kaapi", note: "South Indian, strong & frothed", price: "₹140" },
    { name: "Saffron Cold Brew", note: "18-hour steep, Rajasthani saffron", price: "₹220" },
    { name: "Rose Cardamom Latte", note: "House rose syrup, green cardamom", price: "₹190" },
    { name: "Masala Chai Cortado", note: "Espresso meets desi chai", price: "₹170" },
    { name: "Sourdough Toast", note: "Herb butter, sea salt", price: "₹160" },
    { name: "Millet Cookies", note: "Baked in-house, jaggery sweetened", price: "₹90" },
  ];

  return (
    <div style={{ background: "#120E0A", minHeight: "100vh", fontFamily: "'Jost', sans-serif", color: "#F3EAD8", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,500&family=Jost:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        .display { font-family: 'Cormorant Garamond', serif; }
        .eyebrow {
          letter-spacing: 0.32em;
          text-transform: uppercase;
          font-size: 12px;
          color: #C9A227;
          font-weight: 500;
        }
        .btn-primary {
          background: linear-gradient(180deg, #E4C77E, #C9A227);
          color: #16110C;
          border: none;
          padding: 15px 34px;
          border-radius: 3px;
          font-family: 'Jost', sans-serif;
          font-size: 13px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          box-shadow: 0 8px 24px rgba(201,162,39,0.18);
        }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(201,162,39,0.3); }
        .btn-ghost {
          background: transparent;
          color: #F3EAD8;
          border: 1px solid rgba(243,234,216,0.35);
          padding: 15px 34px;
          border-radius: 3px;
          font-family: 'Jost', sans-serif;
          font-size: 13px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          font-weight: 500;
          cursor: pointer;
          transition: border-color 0.25s ease, background 0.25s ease;
        }
        .btn-ghost:hover { border-color: #C9A227; background: rgba(201,162,39,0.08); }
        .nav-link {
          color: #D9CBA8;
          text-decoration: none;
          font-size: 13px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          font-weight: 400;
          transition: color 0.2s ease;
        }
        .nav-link:hover { color: #E4C77E; }
        .feature-card, .menu-card {
          transition: transform 0.3s ease, border-color 0.3s ease;
        }
        .feature-card:hover, .menu-card:hover {
          transform: translateY(-6px);
          border-color: rgba(201,162,39,0.55);
        }
        .arch-divider {
          width: 1px;
          height: 46px;
          background: linear-gradient(180deg, transparent, #C9A227, transparent);
          margin: 0 auto;
        }
        @keyframes drift {
          0% { background-position: 0 0; }
          100% { background-position: 120px 120px; }
        }
        .grain {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(255,255,255,0.035) 1px, transparent 1px);
          background-size: 3px 3px;
          pointer-events: none;
        }
        @media (max-width: 720px) {
          .hide-mobile { display: none !important; }
          .hero-title { font-size: 58px !important; }
          .section-title { font-size: 34px !important; }
        }
      `}</style>

      {/* NAV */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: scrolled ? "16px 6%" : "26px 6%",
          background: scrolled ? "rgba(18,14,10,0.92)" : "transparent",
          borderBottom: scrolled ? "1px solid rgba(201,162,39,0.18)" : "1px solid transparent",
          backdropFilter: "blur(10px)",
          transition: "all 0.35s ease",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: ARCH,
              border: "1.3px solid #C9A227",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontWeight: 600,
              fontSize: 17,
              color: "#E4C77E",
            }}
          >
            DB
          </div>
          <span className="display" style={{ fontSize: 21, fontStyle: "italic", letterSpacing: "0.02em" }}>
            DéjàBreww
          </span>
        </div>

        <div className="hide-mobile" style={{ display: "flex", gap: 40, alignItems: "center" }}>
          {nav.map((n) => (
            <a key={n.label} href={n.href} className="nav-link">
              {n.label}
            </a>
          ))}
          <a href="#visit" className="btn-primary" style={{ padding: "11px 24px", fontSize: 12 }}>
            Reserve
          </a>
        </div>

        <button
          className="hide-mobile-inverse"
          onClick={() => setMenuOpen((o) => !o)}
          style={{
            display: "none",
            background: "none",
            border: "1px solid rgba(243,234,216,0.4)",
            color: "#F3EAD8",
            width: 38,
            height: 38,
            borderRadius: 3,
          }}
        >
          ☰
        </button>
      </nav>

      {/* HERO */}
      <header
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "140px 6% 80px",
          background:
            "radial-gradient(ellipse 80% 60% at 50% 20%, rgba(201,162,39,0.14), transparent 60%), radial-gradient(ellipse 60% 50% at 80% 90%, rgba(156,74,46,0.12), transparent 60%), #120E0A",
        }}
      >
        <div className="grain" />
        <Reveal>
          <div className="eyebrow" style={{ marginBottom: 22 }}>Work · Focus · Create</div>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            style={{
              width: 108,
              height: 108,
              borderRadius: ARCH,
              border: "1.5px solid #C9A227",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 34px",
              background: "linear-gradient(180deg, rgba(201,162,39,0.12), transparent)",
              position: "relative",
            }}
          >
            <span
              className="display"
              style={{ fontSize: 46, fontStyle: "italic", fontWeight: 600, color: "#E4C77E" }}
            >
              DB
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.18}>
          <h1
            className="display hero-title"
            style={{
              fontSize: "clamp(52px, 9vw, 108px)",
              fontStyle: "italic",
              fontWeight: 500,
              lineHeight: 1.05,
              letterSpacing: "-0.01em",
              maxWidth: 920,
            }}
          >
            Brew. Sip. Relax.
            <span style={{ display: "block", color: "#C9A227", fontSize: "0.5em", fontStyle: "normal", letterSpacing: "0.3em", marginTop: 18, textTransform: "uppercase" }}>
              Repeat.
            </span>
          </h1>
        </Reveal>

        <Reveal delay={0.26}>
          <p style={{ maxWidth: 520, margin: "30px auto 0", color: "#C7B896", fontSize: 16, lineHeight: 1.75, fontWeight: 300 }}>
            A quiet corner in the Pink City for slow mornings, honest coffee,
            and the kind of afternoon that turns into good work.
          </p>
        </Reveal>

        <Reveal delay={0.34}>
          <div style={{ display: "flex", gap: 18, marginTop: 44, flexWrap: "wrap", justifyContent: "center" }}>
            <a href="#visit" className="btn-primary">Reserve a Table</a>
            <a href="#menu" className="btn-ghost">See the Menu</a>
          </div>
        </Reveal>

        <Reveal delay={0.5}>
          <div style={{ marginTop: 90, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <div className="arch-divider" />
          </div>
        </Reveal>
      </header>

      {/* STORY */}
      <section id="story" style={{ padding: "130px 6%", textAlign: "center", position: "relative" }}>
        <Reveal>
          <div className="eyebrow" style={{ marginBottom: 20 }}>Our Story</div>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="display section-title" style={{ fontSize: "clamp(30px, 4vw, 46px)", fontStyle: "italic", fontWeight: 500, maxWidth: 780, margin: "0 auto", lineHeight: 1.3 }}>
            Where Rajasthani warmth meets café culture —
            <span style={{ color: "#C9A227" }}> one unhurried cup at a time.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p style={{ maxWidth: 620, margin: "26px auto 0", color: "#B9A98A", fontSize: 15.5, lineHeight: 1.85, fontWeight: 300 }}>
            DéjàBreww started with a simple idea: build the café we couldn't
            find in Jaipur — string lights over a courtyard, coffee worth
            slowing down for, and enough quiet to actually get things done.
            Come for the brew, stay for the feeling of déjà vu — in the
            best way.
          </p>
        </Reveal>
      </section>

      {/* WORKSPACE */}
      <section
        id="workspace"
        style={{
          padding: "120px 6%",
          background: "linear-gradient(180deg, #16110C, #120E0A)",
          borderTop: "1px solid rgba(201,162,39,0.12)",
          borderBottom: "1px solid rgba(201,162,39,0.12)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 70 }}>
          <Reveal><div className="eyebrow" style={{ marginBottom: 18 }}>Co-Working Space</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="display section-title" style={{ fontSize: "clamp(30px, 4vw, 46px)", fontStyle: "italic", fontWeight: 500 }}>
              Your perfect midday workspace
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                marginTop: 24,
                border: "1px solid rgba(201,162,39,0.4)",
                padding: "10px 24px",
                borderRadius: 3,
                fontSize: 13,
                letterSpacing: "0.08em",
                color: "#E4C77E",
              }}
            >
              Co-working Hours · 12:00 PM – 5:00 PM · Everyday
            </div>
          </Reveal>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 28,
            maxWidth: 1100,
            margin: "0 auto",
          }}
        >
          {features.map((f, i) => (
            <Reveal key={f.title} delay={0.06 * i}>
              <div
                className="feature-card"
                style={{
                  border: "1px solid rgba(201,162,39,0.2)",
                  borderRadius: 6,
                  padding: "42px 24px",
                  textAlign: "center",
                  height: "100%",
                  background: "rgba(201,162,39,0.02)",
                }}
              >
                <ArchIcon>{f.icon}</ArchIcon>
                <h3 className="display" style={{ fontSize: 22, fontStyle: "italic", fontWeight: 500, marginBottom: 10 }}>
                  {f.title}
                </h3>
                <p style={{ fontSize: 13.5, color: "#A99C82", lineHeight: 1.7, fontWeight: 300 }}>{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* MENU */}
      <section id="menu" style={{ padding: "130px 6%" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <Reveal><div className="eyebrow" style={{ marginBottom: 18 }}>From the Menu</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="display section-title" style={{ fontSize: "clamp(30px, 4vw, 46px)", fontStyle: "italic", fontWeight: 500 }}>
              A few house favourites
            </h2>
          </Reveal>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 24,
            maxWidth: 1000,
            margin: "0 auto",
          }}
        >
          {menu.map((m, i) => (
            <Reveal key={m.name} delay={0.05 * i}>
              <div
                className="menu-card"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: 16,
                  padding: "26px 26px",
                  borderBottom: "1px solid rgba(201,162,39,0.18)",
                }}
              >
                <div>
                  <h4 className="display" style={{ fontSize: 20, fontStyle: "italic", fontWeight: 500 }}>{m.name}</h4>
                  <p style={{ fontSize: 12.5, color: "#8A7A5C", marginTop: 6, fontWeight: 300 }}>{m.note}</p>
                </div>
                <span style={{ color: "#E4C77E", fontSize: 15, fontWeight: 500, whiteSpace: "nowrap" }}>{m.price}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* REVIEWS CTA */}
      <section
        style={{
          padding: "110px 6%",
          textAlign: "center",
          background: "linear-gradient(180deg, #120E0A, #16110C)",
          borderTop: "1px solid rgba(201,162,39,0.12)",
        }}
      >
        <Reveal>
          <div className="eyebrow" style={{ marginBottom: 18 }}>Your Review Helps Us Grow</div>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="display section-title" style={{ fontSize: "clamp(28px, 4vw, 42px)", fontStyle: "italic", fontWeight: 500, maxWidth: 560, margin: "0 auto" }}>
            Loved your experience at DéjàBreww?
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p style={{ color: "#B9A98A", marginTop: 16, fontSize: 15, fontWeight: 300 }}>
            ★★★★★ — we'd love to hear from you.
          </p>
        </Reveal>
        <Reveal delay={0.22}>
          <a href="#" className="btn-primary" style={{ display: "inline-block", marginTop: 30 }}>
            Leave a Google Review
          </a>
        </Reveal>
      </section>

      {/* VISIT / FOOTER */}
      <footer id="visit" style={{ padding: "100px 6% 50px", borderTop: "1px solid rgba(201,162,39,0.12)" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 48,
            maxWidth: 1100,
            margin: "0 auto 70px",
          }}
        >
          <Reveal>
            <div>
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: ARCH,
                  border: "1.3px solid #C9A227",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: "italic",
                  fontWeight: 600,
                  fontSize: 19,
                  color: "#E4C77E",
                  marginBottom: 16,
                }}
              >
                DB
              </div>
              <p className="display" style={{ fontSize: 22, fontStyle: "italic", marginBottom: 10 }}>DéjàBreww Café & Co.</p>
              <p style={{ fontSize: 13, color: "#8A7A5C", fontWeight: 300, lineHeight: 1.7 }}>Brew · Sip · Relax<br />Jaipur, Rajasthan</p>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div>
              <h5 style={{ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: "#C9A227", marginBottom: 18 }}>Hours</h5>
              <p style={{ fontSize: 13.5, color: "#D9CBA8", lineHeight: 2, fontWeight: 300 }}>
                Café — 8:00 AM – 11:00 PM<br />
                Co-working — 12:00 PM – 5:00 PM<br />
                Open Everyday
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div>
              <h5 style={{ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: "#C9A227", marginBottom: 18 }}>Find Us</h5>
              <p style={{ fontSize: 13.5, color: "#D9CBA8", lineHeight: 2, fontWeight: 300 }}>
                @deja_brew121<br />
                hello@dejabreww.cafe<br />
                +91 00000 00000
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div>
              <h5 style={{ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: "#C9A227", marginBottom: 18 }}>Explore</h5>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {nav.map((n) => (
                  <a key={n.label} href={n.href} className="nav-link" style={{ fontSize: 13.5 }}>
                    {n.label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div
          style={{
            textAlign: "center",
            paddingTop: 34,
            borderTop: "1px solid rgba(201,162,39,0.1)",
            color: "#6E6046",
            fontSize: 12,
            letterSpacing: "0.05em",
          }}
        >
          © {new Date().getFullYear()} DéjàBreww Café & Co. — Sip. Relax. Repeat.
        </div>
      </footer>
    </div>
  );
}
