import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "Nile AI Solutions — AI agents and software for your business";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Cover() {
  const mark = await readFile(join(process.cwd(), "app/icon.svg"), "base64");
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 72,
        background: "linear-gradient(115deg,#041a23,#054654)",
        color: "white",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 34,
          fontWeight: 700,
        }}
      >
        <img
          width={62}
          height={62}
          alt=""
          src={"data:image/svg+xml;base64," + mark}
        />{" "}
        Nile AI Solutions
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 92,
          lineHeight: 1.04,
          fontWeight: 700,
          letterSpacing: -5,
        }}
      >
        <span>AI agents & software</span>
        <span style={{ color: "#58edd4" }}>for your business.</span>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 25,
        }}
      >
        <span>Based in Uganda · Working worldwide</span>
        <span>nileai.solutions</span>
      </div>
    </div>,
    size,
  );
}
