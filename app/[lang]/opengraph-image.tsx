import { ImageResponse } from "next/og"

// Preview card shown when a page is shared on WhatsApp, LinkedIn, X and similar.
export const alt = "All Star Productions — Events, Exhibitions and Advertising in Saudi Arabia"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// The ALL STAR line wordmark, same drawing as <Wordmark> in components/site/illustrations.tsx.
const wordmark = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 286 24" width="858" height="72" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="136" y1="0" x2="282" y2="20"><stop offset="0" stop-color="#f6e6b0"/><stop offset="0.5" stop-color="#d4af37"/><stop offset="1" stop-color="#b08a2c"/></linearGradient></defs><g stroke="#f3efe6"><path d="M0 20 13 0l13 20"/><path d="M40 0v20h24"/><path d="M80 0v20h24"/></g><g stroke="url(#g)"><path d="M160 0h-19a5 5 0 0 0-5 5 5 5 0 0 0 5 5h14a5 5 0 0 1 5 5 5 5 0 0 1-5 5h-19"/><path d="M176 0h26M189 0v20"/><path d="M216 20 229 0l13 20"/><path d="M256 20V0h19a5 5 0 0 1 5 5v1a5 5 0 0 1-5 5h-19M270 11l10 9"/></g></svg>`
)}`

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          background: "#060503",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(212,175,55,0.550) 0.0%, rgba(212,175,55,0.509) 7.5%, rgba(212,175,55,0.407) 15.0%, rgba(212,175,55,0.275) 22.5%, rgba(212,175,55,0.143) 30.0%, rgba(212,175,55,0.041) 37.5%, rgba(212,175,55,0.000) 45.0%), radial-gradient(circle at 10% 95%, rgba(212,175,55,0.350) 0.0%, rgba(212,175,55,0.324) 6.7%, rgba(212,175,55,0.259) 13.3%, rgba(212,175,55,0.175) 20.0%, rgba(212,175,55,0.091) 26.7%, rgba(212,175,55,0.026) 33.3%, rgba(212,175,55,0.000) 40.0%)",
          color: "#f3efe6",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 10, color: "#d4af37" }}>
          EVENTS · EXHIBITIONS · ADVERTISING
        </div>
        <img src={wordmark} alt="" width={858} height={72} style={{ marginTop: 56, marginLeft: -6 }} />
        <div style={{ display: "flex", marginTop: 34, fontSize: 40, letterSpacing: 22 }}>PRODUCTIONS</div>
        <div style={{ display: "flex", marginTop: 44, fontSize: 32, color: "#b5ae9d" }}>
          Riyadh · Saudi Arabia
        </div>
      </div>
    ),
    size
  )
}
