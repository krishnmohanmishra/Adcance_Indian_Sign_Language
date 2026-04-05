import SectionLabel from "../components/SectionLabel";
import { TEAM, PAPER_INFO } from "../data";

function Avatar({ member }) {
  return (
    <div style={{
      width: 80, height: 80, borderRadius: "50%",
      background: `${member.color}18`,
      border: `2px solid ${member.color}40`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 26, fontWeight: 800, color: member.color,
      fontFamily: "'Sora', sans-serif",
      flexShrink: 0, overflow: "hidden",
    }}>
      {member.photo
        ? <img
            src={member.photo}
            alt={member.name}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        : member.initials
      }
    </div>
  );
}

function TeamCard({ member }) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.025)",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: 20, padding: "2rem",
      flex: "1 1 300px",
    }}>
      {/* Header */}
      <div style={{
        display: "flex", alignItems: "center",
        gap: "1.25rem", marginBottom: "1.5rem",
      }}>
        <Avatar member={member} />
        <div>
          <div style={{
            fontFamily: "'Sora', sans-serif", fontWeight: 700,
            color: "#fff", fontSize: 19,
          }}>{member.name}</div>
          <div style={{
            fontFamily: "'Inter', sans-serif",
            color: member.color, fontSize: 13, marginTop: 3,
          }}>{member.role}</div>
        </div>
      </div>

      {/* Bio */}
      <p style={{
        fontFamily: "'Inter', sans-serif",
        color: "rgba(255,255,255,0.5)", fontSize: 14,
        lineHeight: 1.75, marginBottom: "1.5rem",
      }}>{member.bio}</p>

      {/* Affiliation box */}
      <div style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 12, padding: "1rem 1.1rem",
        marginBottom: "1.25rem",
      }}>
        <div style={{
          fontFamily: "'Inter', sans-serif", fontSize: 11,
          color: "rgba(255,255,255,0.28)", letterSpacing: "0.08em",
          textTransform: "uppercase", marginBottom: 7,
        }}>Affiliation</div>
        <div style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 14, color: "rgba(255,255,255,0.7)",
        }}>{member.dept}</div>
        <div style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 3,
        }}>{member.university}</div>
        <div style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 13, color: member.color, marginTop: 8,
        }}>{member.email}</div>
      </div>

      {/* Education timeline */}
      <div>
        <div style={{
          fontFamily: "'Inter', sans-serif", fontSize: 11,
          color: "rgba(255,255,255,0.28)", letterSpacing: "0.08em",
          textTransform: "uppercase", marginBottom: 10,
        }}>Education</div>
        {member.education.map((e, i) => (
          <div key={i} style={{
            display: "flex", gap: "0.75rem",
            alignItems: "flex-start",
            paddingBottom: i < member.education.length - 1 ? "0.9rem" : 0,
            borderBottom: i < member.education.length - 1
              ? "1px solid rgba(255,255,255,0.05)" : "none",
            marginBottom: i < member.education.length - 1 ? "0.9rem" : 0,
          }}>
            <div style={{
              width: 7, height: 7, borderRadius: "50%",
              background: member.color, marginTop: 5, flexShrink: 0,
            }} />
            <div>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                color: "rgba(255,255,255,0.7)", fontSize: 13, lineHeight: 1.4,
              }}>{e.degree}</div>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                color: "rgba(255,255,255,0.3)", fontSize: 12, marginTop: 3,
              }}>{e.institution} · {e.year}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PublicationCard() {
  return (
    <div style={{
      background: "rgba(255,255,255,0.025)",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: 18, padding: "2rem",
    }}>
      <div style={{
        fontFamily: "'Sora', sans-serif", fontWeight: 700,
        color: "#fff", fontSize: 18, lineHeight: 1.45, marginBottom: "1.5rem",
      }}>
        {PAPER_INFO.title}
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
        gap: "1.25rem",
      }}>
        {[
          { label: "Journal / Conference", value: PAPER_INFO.journal || PAPER_INFO.conference },
          { label: "Year",                  value: PAPER_INFO.year },
          { label: "DOI",                   value: PAPER_INFO.doi },
          { label: "Keywords",              value: PAPER_INFO.keywords.slice(0, 4).join(", ") },
        ].map(item => (
          <div key={item.label}>
            <div style={{
              fontFamily: "'Inter', sans-serif", fontSize: 11,
              color: "rgba(255,255,255,0.28)", letterSpacing: "0.08em",
              textTransform: "uppercase", marginBottom: 5,
            }}>{item.label}</div>
            <div style={{
              fontFamily: "'Inter', sans-serif",
              color: "rgba(255,255,255,0.7)", fontSize: 14, lineHeight: 1.5,
            }}>{item.value}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "1.5rem" }}>
        <div style={{
          fontFamily: "'Inter', sans-serif", fontSize: 11,
          color: "rgba(255,255,255,0.28)", letterSpacing: "0.08em",
          textTransform: "uppercase", marginBottom: 8,
        }}>Abstract</div>
        <p style={{
          fontFamily: "'Inter', sans-serif",
          color: "rgba(255,255,255,0.5)", fontSize: 13, lineHeight: 1.75, margin: 0,
        }}>
          {PAPER_INFO.abstract}
        </p>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div style={{ background: "#030b14", minHeight: "100vh", paddingTop: "64px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "4.5rem 2rem" }}>

        {/* Team section */}
        <SectionLabel>The Team</SectionLabel>
        <h1 style={{
          fontFamily: "'Sora', sans-serif", fontWeight: 800,
          fontSize: "clamp(2rem, 4.5vw, 3rem)",
          color: "#fff", marginBottom: "0.5rem",
        }}>About the Researchers</h1>
        <p style={{
          fontFamily: "'Inter', sans-serif",
          color: "rgba(255,255,255,0.4)", fontSize: "1.05rem",
          maxWidth: 540, marginBottom: "3rem", lineHeight: 1.7,
        }}>
          This research was conducted as part of an undergraduate/postgraduate academic program,
          mentored by experienced faculty in computer vision and machine learning.
        </p>

        {/* Team cards */}
        <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", marginBottom: "5rem" }}>
          {TEAM.map(m => <TeamCard key={m.id} member={m} />)}
        </div>

        {/* Photo placeholder notice */}
        <div style={{
          background: "rgba(0,180,216,0.05)",
          border: "1px dashed rgba(0,180,216,0.25)",
          borderRadius: 12, padding: "1rem 1.5rem",
          marginBottom: "4rem",
          fontFamily: "'Inter', sans-serif", fontSize: 13,
          color: "rgba(255,255,255,0.35)", lineHeight: 1.6,
        }}>
          <span style={{ color: "#00b4d8", fontWeight: 600 }}>📸 To add photos:</span> Place your image files in{" "}
          <code style={{
            background: "rgba(255,255,255,0.06)", borderRadius: 4,
            padding: "1px 6px", fontFamily: "monospace", fontSize: 12,
          }}>public/images/</code> folder, then update{" "}
          <code style={{
            background: "rgba(255,255,255,0.06)", borderRadius: 4,
            padding: "1px 6px", fontFamily: "monospace", fontSize: 12,
          }}>src/data.js</code>{" "}— set{" "}
          <code style={{
            background: "rgba(255,255,255,0.06)", borderRadius: 4,
            padding: "1px 6px", fontFamily: "monospace", fontSize: 12,
          }}>photo: "/images/student.jpg"</code>{" "}for each team member.
        </div>

        {/* Publication */}
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          paddingTop: "3.5rem", marginBottom: "5rem",
        }}>
          <SectionLabel>Publication Details</SectionLabel>
          <h2 style={{
            fontFamily: "'Sora', sans-serif", fontWeight: 700,
            fontSize: "clamp(1.6rem,3vw,2rem)", color: "#fff", marginBottom: "1.75rem",
          }}>Research Paper</h2>
          <PublicationCard />
        </div>

        {/* How to customize */}
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          paddingTop: "3.5rem",
        }}>
          <SectionLabel>Customization Guide</SectionLabel>
          <h2 style={{
            fontFamily: "'Sora', sans-serif", fontWeight: 700,
            fontSize: "clamp(1.6rem,3vw,2rem)", color: "#fff", marginBottom: "1.5rem",
          }}>How to Edit This Website</h2>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1rem",
          }}>
            {[
              {
                file: "src/data.js",
                what: "All your content lives here — team names, photos, emails, abstract, results, keywords, ISL signs, example sentences.",
                color: "#00b4d8",
              },
              {
                file: "public/images/",
                what: "Drop your photo and professor's photo here as student.jpg and professor.jpg, then uncomment the photo field in data.js.",
                color: "#2d9e70",
              },
              {
                file: "src/index.css",
                what: "Global styles and font imports. Change the Google Fonts import here to switch typography.",
                color: "#e07b39",
              },
            ].map(item => (
              <div key={item.file} style={{
                background: "rgba(255,255,255,0.022)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 14, padding: "1.5rem",
              }}>
                <code style={{
                  fontFamily: "monospace", fontSize: 13,
                  color: item.color, display: "block", marginBottom: "0.75rem",
                  background: `${item.color}12`,
                  padding: "4px 10px", borderRadius: 6,
                  width: "fit-content",
                }}>{item.file}</code>
                <div style={{
                  fontFamily: "'Inter', sans-serif",
                  color: "rgba(255,255,255,0.45)", fontSize: 13, lineHeight: 1.65,
                }}>{item.what}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
