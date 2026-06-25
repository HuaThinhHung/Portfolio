import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#000",
          borderRadius: 6,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            color: "#fff",
            fontSize: 11,
            fontWeight: 700,
            fontFamily: "sans-serif",
            letterSpacing: "-0.5px",
          }}
        >
          HTH
        </span>
      </div>
    ),
    { ...size }
  );
}
