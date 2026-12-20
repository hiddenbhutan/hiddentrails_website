import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { drukPath, treks } from "@/data";
import { profilePaths } from "@/lib/profile";

export const alt = "Hidden Trails, a trekking app for Bhutan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [font, mark] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/PlusJakartaSans-ExtraBold.ttf")),
    readFile(join(process.cwd(), "src/assets/art/hidden-trails-mark.png"), "base64"),
  ]);
  const hills = [
    { points: treks.find((t) => t.name === "Dagala")!.profile, h: 300, fill: "#a9c9be" },
    { points: treks.find((t) => t.name === "Gangtey Trail")!.profile, h: 220, fill: "#2f6b57" },
    { points: drukPath.profile, h: 140, fill: "#06251e" },
  ];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f1f6ef", color: "#012d1d", fontFamily: "Jakarta" }}>
        {hills.map((r) => (
          <svg key={r.fill} width="1200" height={r.h} viewBox={`0 0 1200 ${r.h}`} style={{ position: "absolute", left: 0, bottom: 0 }}>
            <path d={profilePaths(r.points, 1200, r.h, 0, r.h * 0.35).area} fill={r.fill} />
          </svg>
        ))}
        <div style={{ display: "flex", flexDirection: "column", padding: "64px 72px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 34 }}>
            <img src={`data:image/png;base64,${mark}`} alt="" width={72} height={72} style={{ borderRadius: 16 }} />
            Hidden Trails
          </div>
          <div style={{ marginTop: 36, fontSize: 88, lineHeight: 1.04, letterSpacing: "-3px", maxWidth: 960 }}>
            Know the trail before you walk it.
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Jakarta", data: font, weight: 800, style: "normal" }] },
  );
}
