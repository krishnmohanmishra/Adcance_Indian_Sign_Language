export default function SectionLabel({ children }) {
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: 8,
      color: "#00b4d8",
      fontFamily: "'Sora', sans-serif",
      fontSize: 12, fontWeight: 600,
      letterSpacing: "0.14em",
      textTransform: "uppercase",
      marginBottom: "0.8rem",
    }}>
      <span style={{
        width: 20, height: 1.5,
        background: "linear-gradient(90deg, #00b4d8, transparent)",
        display: "inline-block",
      }} />
      {children}
    </div>
  );
}
