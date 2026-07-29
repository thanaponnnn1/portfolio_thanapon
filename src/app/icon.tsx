import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** TJ monogram favicon, matching the nav badge. */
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
          background: "#05060a",
          color: "#22d3ee",
          fontSize: 16,
          fontWeight: 700,
          fontFamily: "monospace",
          borderRadius: 6,
          border: "1px solid #164e5c",
        }}
      >
        TJ
      </div>
    ),
    size,
  );
}
