import { ImageResponse } from "next/og";

export const alt =
  "Vexalo AI — Building Autonomous AI Systems for Modern Businesses";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#05070B",
          color: "#FFFFFF",
          padding: "72px 84px",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.2)",
              backgroundColor: "#0B0F17",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            V
          </div>
          <span style={{ fontSize: "26px", fontWeight: 600, letterSpacing: "-0.02em" }}>
            Vexalo AI
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
            }}
          >
            Building Autonomous AI Systems for Modern Businesses.
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#94A3B8",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            SmileDesk · KeyDesk · GlowDesk · CaseDesk · Vexalo Partners
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#94A3B8",
          }}
        >
          <span>24/7 Autonomous Intake · 7-Day Custom Deployment</span>
          <span style={{ color: "#FFFFFF" }}>vexalo-ai.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
