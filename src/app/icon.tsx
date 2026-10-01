import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** The Thnp.Make.Web "T." mark: teal rounded square, white T, amber dot. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#0f5f73",
          borderRadius: 8,
        }}
      >
        <div style={{ position: "absolute", left: 8, top: 8, width: 13, height: 3.5, background: "#ffffff" }} />
        <div style={{ position: "absolute", left: 12.75, top: 8, width: 3.5, height: 16, background: "#ffffff" }} />
        <div style={{ position: "absolute", left: 21, top: 19.5, width: 5.5, height: 5.5, borderRadius: 999, background: "#b45309" }} />
      </div>
    ),
    size,
  );
}
