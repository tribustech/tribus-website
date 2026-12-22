import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Tribus Discounts for Shopify: every promotion in one place, shown as a real sale price.";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#3b3a3a",
          padding: "72px",
          fontFamily: "sans-serif",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
          <div style={{ fontSize: 28, color: "#01c2bb", fontWeight: 700, letterSpacing: 2 }}>
            SHOPIFY APP · TRIBUS
          </div>
          <div style={{ fontSize: 76, color: "#f3f3f3", fontWeight: 700, lineHeight: 1.05, marginTop: 18 }}>
            Tribus Discounts
          </div>
          <div style={{ fontSize: 36, color: "#c0c1c3", marginTop: 22, lineHeight: 1.3 }}>
            Every promotion in one place, shown as a real sale price.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            background: "#ffffff",
            borderRadius: 32,
            padding: 36,
            width: 360,
          }}
        >
          <div style={{ display: "flex", alignSelf: "flex-start", background: "#db5461", color: "#fff", fontSize: 28, fontWeight: 700, borderRadius: 999, padding: "6px 20px" }}>
            −30%
          </div>
          <div style={{ fontSize: 30, color: "#3b3a3a", fontWeight: 700, marginTop: 24 }}>Merino Wool Scarf</div>
          <div style={{ display: "flex", alignItems: "baseline", marginTop: 10 }}>
            <div style={{ fontSize: 44, color: "#db5461", fontWeight: 700 }}>$41.30</div>
            <div style={{ fontSize: 28, color: "#5c5b5b", marginLeft: 16, textDecoration: "line-through" }}>$59.00</div>
          </div>
          <div style={{ display: "flex", marginTop: 26, height: 14, borderRadius: 999, background: "#e9e9ea" }}>
            <div style={{ width: "69%", height: 14, borderRadius: 999, background: "#01c2bb" }} />
          </div>
          <div style={{ fontSize: 22, color: "#5c5b5b", marginTop: 10 }}>$18.70 more for 15% off</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
