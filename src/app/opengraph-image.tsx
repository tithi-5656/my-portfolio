import { ImageResponse } from "next/og";
import { portfolio } from "@/data/portfolio";

export const alt = `${portfolio.profile.name}, ${portfolio.profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const { profile } = portfolio;
  const stack = ["React.js", "Next.js", "Laravel", "PHP", "Socket.io", "PostgreSQL"];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#0e0d0b",
          color: "#f2ede5",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 4, color: "#a69d90", textTransform: "uppercase" }}>
          {`${profile.headline} · ${profile.yearsOfExperience} years`}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 140, lineHeight: 1, letterSpacing: -4 }}>{profile.name}</div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 32, color: "#a69d90", maxWidth: 980 }}>
            Scalable, maintainable web applications, from the interface to the database.
          </div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {stack.map((s) => (
            <div
              key={s}
              style={{
                display: "flex",
                border: "1px solid #433d35",
                borderRadius: 999,
                padding: "10px 22px",
                fontSize: 24,
                color: "#ff8a5c",
              }}
            >
              {s}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
