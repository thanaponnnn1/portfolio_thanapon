import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Social card, generated at build time. Deliberately uses only system fonts and
 * CSS gradients: next/og would otherwise need a font file fetched over the
 * network, which makes the build depend on a third party being up.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#05060a",
          backgroundImage:
            "radial-gradient(circle at 25% 30%, rgba(34,211,238,0.20), transparent 55%), radial-gradient(circle at 80% 75%, rgba(167,139,250,0.18), transparent 55%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 22,
            color: "#22d3ee",
            fontFamily: "monospace",
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: "#34d399",
            }}
          />
          {`Open to backend roles · ${profile.location}`}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 32,
            fontSize: 92,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1,
            color: "#e6edf3",
          }}
        >
          <div>{profile.firstName.toUpperCase()}</div>
          <div style={{ color: "#22d3ee" }}>{profile.lastName.toUpperCase()}</div>
        </div>

        {/* Satori requires an explicit display on any element with more than
            one child, and `{expr} literal` counts as two. */}
        <div
          style={{
            display: "flex",
            marginTop: 36,
            fontSize: 30,
            color: "#8b98a9",
            fontFamily: "monospace",
          }}
        >
          {`${profile.role} · Node.js · TypeScript · Cloud`}
        </div>

        <div
          style={{
            display: "flex",
            gap: 12,
            marginTop: 40,
            flexWrap: "wrap",
          }}
        >
          {["Express", "MySQL", "PostgreSQL", "MongoDB", "Docker", "AWS", "Redis"].map((tech) => (
            <div
              key={tech}
              style={{
                border: "1px solid #1b2430",
                borderRadius: 8,
                padding: "8px 16px",
                fontSize: 22,
                color: "#8b98a9",
                fontFamily: "monospace",
              }}
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
