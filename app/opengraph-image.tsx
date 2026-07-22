import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "EcoFleet — Fleet Operations, Simplified.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0e2647",
          padding: "0 100px",
        }}
      >
        {/* Logo */}
        <img
          src="https://ecofleetusa.com/logo-white.png"
          style={{ height: 68, objectFit: "contain", marginBottom: 44 }}
        />

        {/* Eyebrow */}
        <div
          style={{
            color: "#F58245",
            fontSize: 20,
            letterSpacing: "0.3em",
            fontWeight: 700,
            marginBottom: 28,
            display: "flex",
          }}
        >
          FLEET OPERATIONS PARTNER
        </div>

        {/* Headline */}
        <div
          style={{
            color: "white",
            fontSize: 86,
            fontWeight: 800,
            textAlign: "center",
            lineHeight: 1.05,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          Fleet Operations, Simplified.
        </div>

        {/* Orange accent bar */}
        <div
          style={{
            width: 72,
            height: 3,
            backgroundColor: "#F58245",
            marginTop: 48,
            display: "flex",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
