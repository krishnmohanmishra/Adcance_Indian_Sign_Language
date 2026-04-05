import { useState, useEffect } from "react";

export default function Nav({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(3,11,20,0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "none",
      transition: "all 0.35s ease",
      padding: "0 2.5rem",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      height: "64px",
    }}>
      {/* Logo */}
      <div
        style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}
        onClick={() => setPage("home")}
      >
        <div style={{
          width: 38, height: 38, borderRadius: 9,
          background: "linear-gradient(135deg, #00b4d8 0%, #0077b6 100%)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 13, fontWeight: 800, color: "#fff",
          fontFamily: "'Sora', sans-serif", letterSpacing: "0.04em",
          boxShadow: "0 0 20px rgba(0,180,216,0.3)",
        }}>ISL</div>
        <div>
          <div style={{
            color: "#fff", fontFamily: "'Sora', sans-serif",
            fontWeight: 700, fontSize: 14, lineHeight: 1.2,
          }}>SignBridge</div>
          <div style={{
            color: "rgba(255,255,255,0.35)", fontFamily: "'Inter', sans-serif",
            fontSize: 11, lineHeight: 1,
          }}>Research Project</div>
        </div>
      </div>

      {/* Nav links */}
      <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
        {[
          { label: "Home",  key: "home" },
          { label: "About", key: "about" },
        ].map(({ label, key }) => (
          <button
            key={key}
            onClick={() => setPage(key)}
            style={{
              background: page === key ? "rgba(0,180,216,0.12)" : "transparent",
              border: page === key
                ? "1px solid rgba(0,180,216,0.35)"
                : "1px solid transparent",
              color: page === key ? "#00b4d8" : "rgba(255,255,255,0.6)",
              padding: "7px 20px", borderRadius: 7,
              fontFamily: "'Sora', sans-serif", fontSize: 14, fontWeight: 500,
              transition: "all 0.2s",
            }}
          >{label}</button>
        ))}
      </div>
    </nav>
  );
}
