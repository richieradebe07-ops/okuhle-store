import Image from "next/image";
import { site } from "@/lib/site";

/**
 * The one pinned/parallax moment on the homepage (Part D of the brief this
 * implements explicitly suggests exactly this: the brand's "okuhle means
 * something beautiful" line, pinned briefly while the background shifts
 * behind it). Previously that line was just one sentence buried inside the
 * hero's sub-copy (lib/site.ts heroSub) — it's pulled out here and given the
 * standalone weight the brief asked for, rather than only getting a font
 * class applied where it already sat.
 *
 * "Pinned" is position: sticky rather than a JS scroll-jacking library —
 * cheap, works everywhere, and degrades to "just a normal section" if
 * sticky positioning is ever unsupported rather than breaking anything.
 */
export function BrandStatement() {
  return (
    <section
      style={{
        position: "relative",
        height: "100vh",
        minHeight: "32rem",
        maxHeight: "48rem",
        overflow: "hidden",
      }}
    >
      <div className="statement-pin" style={{ height: "100vh", maxHeight: "48rem" }}>
        <div
          className="statement-bg"
          style={{ position: "absolute", inset: 0, transform: "scale(1.15)" }}
        >
          <Image
            src="/gallery/community/ohy-back-print-hillside.jpg"
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(11,11,12,0.55) 0%, rgba(11,11,12,0.35) 50%, rgba(11,11,12,0.6) 100%)",
            }}
          />
          <div className="grain" aria-hidden="true" />
        </div>

        <div
          style={{
            position: "relative",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "0 clamp(1.5rem, 6vw, 4rem)",
          }}
        >
          <p
            className="display-huge"
            style={{
              margin: 0,
              color: "#f5ede0",
              fontSize: "clamp(2rem, 7vw, 4.5rem)",
              maxWidth: "20ch",
            }}
          >
            {site.name} means <span style={{ color: "var(--gold-bright)" }}>something beautiful</span>.
          </p>
        </div>
      </div>
    </section>
  );
}
