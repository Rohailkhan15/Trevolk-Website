import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_URL } from "@/lib/site";

// The preview card shown when a Trevolk link is shared. Flat and geometric, per the brand book.
export const alt = "Trevolk: AI automations for modern businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const navy = "#0B1B3A";
const amber = "#E8A010";
// Brand Slate (#475569) is too dark to read on Ink Navy, so the line uses the site's
// on-navy body tone: white at 72%, which lands on a cool slate grey.
const slateOnNavy = "rgba(255, 255, 255, 0.72)";
const frame = "rgba(255, 255, 255, 0.12)";

// Logo aspect ratio from the v4 master (3784 x 909).
const LOGO_WIDTH = 520;
const LOGO_HEIGHT = Math.round((LOGO_WIDTH * 909) / 3784);

function Corner({ top, left }) {
  // Small crosshair where the frame lines meet, echoing the site's blueprint frames.
  const pos = { position: "absolute", top: top - 10, left: left - 10, width: 20, height: 20, display: "flex" };
  return (
    <div style={pos}>
      <div style={{ position: "absolute", top: 9, left: 0, width: 20, height: 2, background: "rgba(255,255,255,0.35)" }} />
      <div style={{ position: "absolute", top: 0, left: 9, width: 2, height: 20, background: "rgba(255,255,255,0.35)" }} />
    </div>
  );
}

export default async function OpengraphImage() {
  const [logoSvg, inter] = await Promise.all([
    readFile(join(process.cwd(), "public/brand/trevolk-logo-dark.svg"), "utf8"),
    readFile(join(process.cwd(), "assets/fonts/Inter-Medium.ttf")),
  ]);
  const logoSrc = `data:image/svg+xml;base64,${Buffer.from(logoSvg).toString("base64")}`;
  const host = new URL(SITE_URL).host;

  const inset = 56;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: navy,
          fontFamily: "Inter",
        }}
      >
        {/* Frame lines */}
        <div style={{ position: "absolute", top: inset, left: 0, width: 1200, height: 1, background: frame }} />
        <div style={{ position: "absolute", bottom: inset, left: 0, width: 1200, height: 1, background: frame }} />
        <div style={{ position: "absolute", left: inset, top: 0, width: 1, height: 630, background: frame }} />
        <div style={{ position: "absolute", right: inset, top: 0, width: 1, height: 630, background: frame }} />
        <Corner top={inset} left={inset} />
        <Corner top={inset} left={1200 - inset} />
        <Corner top={630 - inset} left={inset} />
        <Corner top={630 - inset} left={1200 - inset} />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingLeft: 120,
            width: "100%",
            height: "100%",
          }}
        >
          {/* The logo master has ~70 units of left padding; pull it back so the T lines up with the bar and text. */}
          <img src={logoSrc} width={LOGO_WIDTH} height={LOGO_HEIGHT} alt="" style={{ marginLeft: -10 }} />
          <div style={{ marginTop: 44, width: 88, height: 8, borderRadius: 4, background: amber }} />
          <div style={{ marginTop: 32, fontSize: 40, color: slateOnNavy, letterSpacing: -0.5 }}>
            AI automations for modern businesses
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: 120,
            bottom: inset + 28,
            fontSize: 22,
            color: "rgba(255, 255, 255, 0.5)",
            letterSpacing: 1,
          }}
        >
          {host}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Inter", data: inter, style: "normal", weight: 500 }],
    }
  );
}
