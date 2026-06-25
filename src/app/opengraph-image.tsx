import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: "#0a0a0a",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px 100px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Accent line */}
        <div
          style={{
            width: 60,
            height: 4,
            background: "#fff",
            marginBottom: 40,
            borderRadius: 2,
          }}
        />

        {/* Name */}
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: "#ffffff",
            letterSpacing: "-2px",
            lineHeight: 1.1,
            marginBottom: 24,
          }}
        >
          Hứa Thịnh Hưng
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: 28,
            fontWeight: 400,
            color: "#a0a0a0",
            letterSpacing: "-0.5px",
            marginBottom: 48,
          }}
        >
          IT Executive · Shopify Developer · Frontend Developer
        </div>

        {/* Tags */}
        <div style={{ display: "flex", gap: 16 }}>
          {["Next.js", "Shopify", "AI Automation", "SEO/CRO"].map((tag) => (
            <div
              key={tag}
              style={{
                background: "#1a1a1a",
                border: "1px solid #333",
                borderRadius: 8,
                padding: "8px 20px",
                color: "#d0d0d0",
                fontSize: 20,
              }}
            >
              {tag}
            </div>
          ))}
        </div>

        {/* Logo watermark */}
        <div
          style={{
            position: "absolute",
            bottom: 60,
            right: 100,
            fontSize: 20,
            color: "#444",
            fontWeight: 600,
            letterSpacing: "3px",
          }}
        >
          huathinhhung.com
        </div>
      </div>
    ),
    { ...size }
  );
}
