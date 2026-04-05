import { PAPER_INFO } from "../data";

export default function Footer({ setPage }) {
  return (
    <footer style={{
      background: "#020810",
      borderTop: "1px solid rgba(255,255,255,0.06)",
      padding: "3rem 2rem",
    }}>
      <div style={{ maxWidth: 960, margin: "0 auto", textAlign: "center" }}>
        <div style={{
          fontFamily: "'Sora', sans-serif", fontWeight: 800,
          fontSize: 20, color: "#fff", marginBottom: "0.4rem",
        }}>
          SignBridge Research
        </div>
        <div style={{
          fontFamily: "'Inter', sans-serif",
          color: "rgba(255,255,255,0.3)", fontSize: 13, marginBottom: "1.5rem",
          maxWidth: 480, margin: "0 auto 1.5rem",
        }}>
          {PAPER_INFO.title} · {PAPER_INFO.year}
        </div>
        <div style={{
          display: "flex", gap: "1rem", justifyContent: "center", marginBottom: "2rem",
        }}>
          {["Home", "About"].map(p => (
            <button
              key={p}
              onClick={() => setPage(p.toLowerCase())}
              style={{
                background: "transparent", border: "none",
                color: "rgba(255,255,255,0.4)",
                fontFamily: "'Inter', sans-serif", fontSize: 14,
                textDecoration: "underline",
                textDecorationColor: "rgba(255,255,255,0.15)",
              }}
            >{p}</button>
          ))}
        </div>
        <div style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 12, color: "rgba(255,255,255,0.2)",
        }}>
          Built for academic research · Indian Sign Language Recognition Project · {PAPER_INFO.year}
        </div>
      </div>
    </footer>
  );
}
