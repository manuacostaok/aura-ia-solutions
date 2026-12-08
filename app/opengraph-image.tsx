import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site-config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0b1318",
          color: "#edf4f5",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <svg width="96" height="96" viewBox="260 140 560 560" fill="none" stroke="#87ced2" strokeWidth="22" strokeLinecap="round">
            <path d="M 501.7 312.8 A 115 115 0 1 0 578.3 312.8" />
            <path d="M 470.1 245.6 A 190 190 0 1 0 609.9 245.6" />
            <path d="M 440.8 175.7 A 265 265 0 1 0 639.2 175.7" />
            <circle cx="540" cy="420" r="42" fill="#87ced2" stroke="none" />
          </svg>
          <svg width="196" height="48" viewBox="190 710 700 170" fill="none" stroke="#87ced2" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 208 860 L 268 742 Q 276 726 284 742 L 344 860" />
            <path d="M 394 738 L 394 812 Q 394 860 442 860 L 470 860 Q 518 860 518 812 L 518 738" />
            <path d="M 572 860 L 572 738 L 646 738 Q 690 738 690 776 Q 690 812 646 812 L 586 812 M 646 812 L 694 860" />
            <path d="M 736 860 L 796 742 Q 804 726 812 742 L 872 860" />
          </svg>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05 }}>
            {siteConfig.headline}
          </div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 30, color: "#b9c8cb" }}>
            Webs · Paneles · Agentes de WhatsApp
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
