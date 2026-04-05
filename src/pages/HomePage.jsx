import { useState } from "react";
import SectionLabel from "../components/SectionLabel";
import { PAPER_INFO, ISL_SIGNS, EXAMPLE_SENTENCES, IMPACT_STATS } from "../data";

// ─── Hero ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      background: "linear-gradient(160deg, #020c14 0%, #04172a 55%, #071a2e 100%)",
      position: "relative", overflow: "hidden",
      padding: "7rem 2rem 5rem",
      textAlign: "center",
    }}>
      {/* Background glow */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: [
          "radial-gradient(ellipse 60% 40% at 20% 30%, rgba(0,119,182,0.14) 0%, transparent 60%)",
          "radial-gradient(ellipse 50% 40% at 80% 70%, rgba(0,180,216,0.09) 0%, transparent 60%)",
        ].join(","),
      }} />

      {/* Badge */}
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        background: "rgba(0,180,216,0.08)",
        border: "1px solid rgba(0,180,216,0.22)",
        borderRadius: 100, padding: "6px 18px", marginBottom: "2rem",
        color: "#00b4d8",
        fontFamily: "'Sora', sans-serif", fontSize: 13, fontWeight: 600,
        letterSpacing: "0.04em",
      }}>
        <span style={{
          width: 7, height: 7, borderRadius: "50%",
          background: "#00b4d8", display: "inline-block",
          animation: "pulse 2s infinite",
        }} />
        Research Paper · {PAPER_INFO.year}
      </div>

      {/* Title */}
      <h1 style={{
        fontFamily: "'Sora', sans-serif", fontWeight: 800,
        fontSize: "clamp(2rem, 5.5vw, 4rem)",
        color: "#fff", lineHeight: 1.12, maxWidth: 820,
        margin: "0 auto 1rem", letterSpacing: "-0.025em",
      }}>
        Indian Sign Language
        <br />
        <span style={{ color: "#00b4d8" }}>Recognition</span> Using Deep Learning
      </h1>

      <p style={{
        fontFamily: "'Inter', sans-serif", fontSize: "1.1rem",
        color: "rgba(255,255,255,0.5)", maxWidth: 540,
        margin: "0 auto 1rem", lineHeight: 1.75,
      }}>
        {PAPER_INFO.subtitle}
      </p>
      <p style={{
        fontFamily: "'Inter', sans-serif", fontSize: 13,
        color: "rgba(255,255,255,0.25)", marginBottom: "2.5rem",
      }}>
        {PAPER_INFO.journal} · DOI: {PAPER_INFO.doi}
      </p>

      {/* Keywords */}
      <div style={{
        display: "flex", flexWrap: "wrap", gap: "0.6rem",
        justifyContent: "center", marginBottom: "3.5rem",
      }}>
        {PAPER_INFO.keywords.map(k => (
          <span key={k} style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "rgba(255,255,255,0.55)",
            borderRadius: 100, padding: "5px 14px",
            fontSize: 13, fontFamily: "'Inter', sans-serif",
          }}>{k}</span>
        ))}
      </div>

      {/* Top-3 stats */}
      <div style={{
        display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center",
      }}>
        {PAPER_INFO.results.slice(0, 3).map(r => (
          <div key={r.metric} style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.09)",
            borderRadius: 14, padding: "1.4rem 2.2rem", textAlign: "center",
          }}>
            <div style={{
              fontFamily: "'Sora', sans-serif", fontWeight: 800,
              fontSize: "2.1rem", color: "#00b4d8",
            }}>{r.value}</div>
            <div style={{
              fontFamily: "'Inter', sans-serif", fontSize: 13,
              color: "rgba(255,255,255,0.4)", marginTop: 5,
            }}>{r.metric}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Community Impact ─────────────────────────────────────────────────────────
function ImpactBanner() {
  return (
    <div style={{
      background: "linear-gradient(90deg, rgba(0,119,182,0.15) 0%, rgba(0,180,216,0.08) 100%)",
      borderTop: "1px solid rgba(0,180,216,0.15)",
      borderBottom: "1px solid rgba(0,180,216,0.15)",
      padding: "2.5rem 2rem",
    }}>
      <div style={{
        maxWidth: 960, margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "2rem", textAlign: "center",
      }}>
        {IMPACT_STATS.map(s => (
          <div key={s.label}>
            <div style={{
              fontFamily: "'Sora', sans-serif", fontWeight: 800,
              fontSize: "2rem", color: "#00b4d8",
            }}>{s.value}</div>
            <div style={{
              fontFamily: "'Inter', sans-serif", fontSize: 13,
              color: "rgba(255,255,255,0.45)", marginTop: 6, lineHeight: 1.5,
            }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── ISL Demo ─────────────────────────────────────────────────────────────────
function ISLDemo() {
  const [active, setActive] = useState(0);
  const [recognized, setRecognized] = useState(ISL_SIGNS[0].letter);
  const [processing, setProcessing] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  const simulate = (idx) => {
    if (processing) return;
    setActive(idx);
    setRecognized(null);
    setProcessing(true);
    setTimeout(() => {
      setRecognized(ISL_SIGNS[idx].letter);
      setAnimKey(k => k + 1);
      setProcessing(false);
    }, 850);
  };

  return (
    <section style={{ background: "#040d18", padding: "5rem 2rem" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <SectionLabel>Interactive Demo</SectionLabel>
        <h2 style={{
          fontFamily: "'Sora', sans-serif", fontWeight: 700,
          fontSize: "clamp(1.7rem, 3.5vw, 2.4rem)", color: "#fff", marginBottom: "0.5rem",
        }}>
          ISL Gesture Recognition Demo
        </h2>
        <p style={{
          color: "rgba(255,255,255,0.4)", fontFamily: "'Inter', sans-serif",
          marginBottom: "2.5rem", maxWidth: 520, lineHeight: 1.7,
        }}>
          Select any ISL letter below to see how our CNN model identifies the hand gesture in real-time. 
          In the actual system, live webcam input is processed at 23ms per frame.
        </p>

        <div style={{
          display: "grid", gridTemplateColumns: "minmax(260px,400px) 1fr",
          gap: "2.5rem", alignItems: "start",
        }}>
          {/* Gesture viewer */}
          <div>
            <div style={{
              background: "rgba(0,180,216,0.04)",
              border: "1px solid rgba(0,180,216,0.14)",
              borderRadius: 20, padding: "2.5rem 2rem",
              textAlign: "center", minHeight: 300,
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", gap: "1rem",
            }}>
              {/* Gesture display */}
              <div style={{
                width: 120, height: 120, borderRadius: "50%",
                background: "rgba(0,180,216,0.07)",
                border: "1.5px solid rgba(0,180,216,0.2)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "3.5rem",
              }}>
                {ISL_SIGNS[active].gesture}
              </div>

              <div style={{
                fontFamily: "'Inter', sans-serif",
                color: "rgba(255,255,255,0.4)", fontSize: 13,
                maxWidth: 220, lineHeight: 1.6,
              }}>
                {ISL_SIGNS[active].description}
              </div>

              {/* Result */}
              {processing ? (
                <div style={{
                  display: "flex", alignItems: "center", gap: 8,
                  color: "rgba(255,255,255,0.3)", fontSize: 13,
                  fontFamily: "'Inter', sans-serif",
                }}>
                  <span style={{ animation: "spin 0.9s linear infinite", display: "inline-block" }}>⟳</span>
                  Processing gesture…
                </div>
              ) : recognized ? (
                <div key={animKey} style={{
                  background: "rgba(0,180,216,0.1)",
                  border: "1px solid rgba(0,180,216,0.28)",
                  borderRadius: 12, padding: "0.875rem 2.5rem",
                  animation: "fadeSlideIn 0.4s ease",
                  textAlign: "center",
                }}>
                  <div style={{
                    fontFamily: "'Inter', sans-serif", fontSize: 11,
                    color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em",
                    textTransform: "uppercase", marginBottom: 4,
                  }}>Recognized</div>
                  <div style={{
                    fontFamily: "'Sora', sans-serif", fontWeight: 800,
                    fontSize: "2.5rem", color: "#00b4d8",
                  }}>{recognized}</div>
                  <div style={{
                    fontFamily: "'Inter', sans-serif", fontSize: 11,
                    color: "rgba(0,180,216,0.6)", marginTop: 2,
                  }}>Confidence: 97.3%</div>
                </div>
              ) : null}
            </div>

            {/* Note */}
            <p style={{
              color: "rgba(255,255,255,0.2)", fontSize: 11,
              fontFamily: "'Inter', sans-serif", marginTop: "0.75rem",
              lineHeight: 1.6, fontStyle: "italic",
            }}>
              * Simulated demo. Actual model processes live webcam frames via CNN inference pipeline.
            </p>
          </div>

          {/* Letter grid */}
          <div>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "0.6rem",
            }}>
              {ISL_SIGNS.map((s, i) => (
                <button
                  key={s.letter}
                  onClick={() => simulate(i)}
                  disabled={processing}
                  style={{
                    background: active === i
                      ? "rgba(0,180,216,0.18)"
                      : "rgba(255,255,255,0.025)",
                    border: active === i
                      ? "1px solid rgba(0,180,216,0.45)"
                      : "1px solid rgba(255,255,255,0.07)",
                    color: active === i ? "#00b4d8" : "rgba(255,255,255,0.55)",
                    borderRadius: 10, padding: "0.9rem 0.5rem",
                    transition: "all 0.2s",
                    fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: 18,
                    display: "flex", flexDirection: "column",
                    alignItems: "center", gap: 4,
                    opacity: processing && active !== i ? 0.5 : 1,
                  }}
                >
                  {s.letter}
                  <span style={{ fontSize: 10, fontWeight: 400, opacity: 0.55 }}>{s.gesture}</span>
                </button>
              ))}
            </div>
            <div style={{
              marginTop: "1.5rem",
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 10, padding: "1rem 1.25rem",
            }}>
              <div style={{
                fontFamily: "'Inter', sans-serif", fontSize: 12,
                color: "rgba(255,255,255,0.25)", marginBottom: "0.4rem",
                letterSpacing: "0.08em", textTransform: "uppercase",
              }}>How the real system works</div>
              <div style={{
                fontFamily: "'Inter', sans-serif", fontSize: 13,
                color: "rgba(255,255,255,0.45)", lineHeight: 1.65,
              }}>
                Webcam feed → Hand segmentation (OpenCV) → CNN inference (7-layer custom architecture) → Smoothed prediction output displayed as text/speech.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── ISL Sentences ────────────────────────────────────────────────────────────
function ISLSentences() {
  const [active, setActive] = useState(0);

  return (
    <section style={{ background: "#030c16", padding: "5rem 2rem" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <SectionLabel>Example Phrases</SectionLabel>
        <h2 style={{
          fontFamily: "'Sora', sans-serif", fontWeight: 700,
          fontSize: "clamp(1.7rem, 3.5vw, 2.4rem)", color: "#fff", marginBottom: "0.5rem",
        }}>
          ISL in Everyday Communication
        </h2>
        <p style={{
          color: "rgba(255,255,255,0.4)", fontFamily: "'Inter', sans-serif",
          marginBottom: "2.5rem", maxWidth: 520, lineHeight: 1.7,
        }}>
          Deaf and mute individuals in India use ISL with a Subject-Object-Verb sentence structure,
          different from spoken Hindi/English. Our model is trained to handle this grammar.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
          {EXAMPLE_SENTENCES.map((s, i) => (
            <div
              key={i}
              onClick={() => setActive(i)}
              style={{
                background: active === i
                  ? "rgba(0,180,216,0.06)"
                  : "rgba(255,255,255,0.02)",
                border: active === i
                  ? "1px solid rgba(0,180,216,0.28)"
                  : "1px solid rgba(255,255,255,0.06)",
                borderRadius: 14, padding: "1.25rem 1.5rem",
                cursor: "pointer", transition: "all 0.25s",
                display: "flex", alignItems: "center", gap: "1.25rem",
              }}
            >
              <span style={{ fontSize: 26, flexShrink: 0 }}>{s.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{
                  fontFamily: "'Courier New', monospace",
                  fontSize: 12, fontWeight: 600,
                  color: "#00b4d8", letterSpacing: "0.07em",
                  marginBottom: 5,
                }}>{s.isl}</div>
                <div style={{
                  fontFamily: "'Inter', sans-serif",
                  color: "rgba(255,255,255,0.75)", fontSize: 15,
                  marginBottom: 4,
                }}>{s.meaning}</div>
                <div style={{
                  fontFamily: "'Inter', sans-serif",
                  color: "rgba(255,255,255,0.3)", fontSize: 12,
                }}>{s.context}</div>
              </div>
              {active === i && (
                <div style={{
                  background: "rgba(0,180,216,0.12)",
                  border: "1px solid rgba(0,180,216,0.28)",
                  borderRadius: 6, padding: "4px 10px",
                  color: "#00b4d8", fontSize: 11,
                  fontFamily: "'Sora', sans-serif",
                  fontWeight: 600, letterSpacing: "0.05em",
                  flexShrink: 0,
                }}>RECOGNIZED</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Abstract ─────────────────────────────────────────────────────────────────
function Abstract() {
  return (
    <section style={{ background: "#040d18", padding: "5rem 2rem" }}>
      <div style={{ maxWidth: 840, margin: "0 auto" }}>
        <SectionLabel>Research Abstract</SectionLabel>
        <h2 style={{
          fontFamily: "'Sora', sans-serif", fontWeight: 700,
          fontSize: "clamp(1.7rem, 3.5vw, 2.4rem)", color: "#fff", marginBottom: "2rem",
        }}>
          Overview of the Study
        </h2>

        <div style={{
          background: "rgba(0,180,216,0.04)",
          borderLeft: "3px solid #00b4d8",
          borderRadius: "0 14px 14px 0",
          padding: "2rem 2.5rem", marginBottom: "2.5rem",
        }}>
          <p style={{
            fontFamily: "'Inter', sans-serif", fontSize: "1.05rem",
            color: "rgba(255,255,255,0.72)", lineHeight: 1.9, margin: 0,
          }}>
            {PAPER_INFO.abstract}
          </p>
        </div>

        {/* All result metrics */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: "1rem",
        }}>
          {PAPER_INFO.results.map(r => (
            <div key={r.metric} style={{
              background: "rgba(255,255,255,0.025)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 12, padding: "1.25rem 1rem", textAlign: "center",
            }}>
              <div style={{
                fontFamily: "'Sora', sans-serif", fontWeight: 800,
                fontSize: "1.7rem", color: "#00b4d8",
              }}>{r.value}</div>
              <div style={{
                fontFamily: "'Inter', sans-serif", fontSize: 12,
                color: "rgba(255,255,255,0.45)", marginTop: 5,
              }}>{r.metric}</div>
              <div style={{
                fontFamily: "'Inter', sans-serif", fontSize: 11,
                color: "rgba(255,255,255,0.25)", marginTop: 3,
              }}>{r.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Methodology ──────────────────────────────────────────────────────────────
function Methodology() {
  return (
    <section style={{ background: "#030b14", padding: "5rem 2rem" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <SectionLabel>How It Works</SectionLabel>
        <h2 style={{
          fontFamily: "'Sora', sans-serif", fontWeight: 700,
          fontSize: "clamp(1.7rem, 3.5vw, 2.4rem)", color: "#fff", marginBottom: "2.5rem",
        }}>
          Research Methodology
        </h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
          gap: "1.25rem",
        }}>
          {PAPER_INFO.methodology.map((m, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.022)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 16, padding: "1.75rem",
              transition: "border-color 0.2s",
            }}>
              <div style={{
                fontFamily: "'Sora', sans-serif", fontWeight: 800,
                fontSize: "2.2rem", color: "rgba(0,180,216,0.22)",
                lineHeight: 1, marginBottom: "0.75rem",
              }}>{m.step}</div>
              <div style={{
                fontFamily: "'Sora', sans-serif", fontWeight: 600,
                color: "#fff", fontSize: 16, marginBottom: "0.6rem",
              }}>{m.title}</div>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                color: "rgba(255,255,255,0.45)", fontSize: 14, lineHeight: 1.7,
              }}>{m.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── HomePage ─────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      <Hero />
      <ImpactBanner />
      <ISLDemo />
      <ISLSentences />
      <Abstract />
      <Methodology />
    </>
  );
}
