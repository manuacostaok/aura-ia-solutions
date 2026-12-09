import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b1318",
          borderRadius: 96,
        }}
      >
        <svg width="430" height="430" viewBox="260 140 560 560" fill="none" stroke="#87ced2" strokeWidth="38" strokeLinecap="round">
          <path d="M 501.7 312.8 A 115 115 0 1 0 578.3 312.8" />
          <path d="M 440.8 175.7 A 265 265 0 1 0 639.2 175.7" />
          <circle cx="540" cy="420" r="52" fill="#87ced2" stroke="none" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
