import Link from "next/link";
import Image from "next/image";
import { Container, Section } from "@/components/Section";
import { ProductCard } from "@/components/ProductCard";
import { EmailSignup } from "@/components/EmailSignup";
import { HeroPanels } from "@/components/HeroPanels";
import { Icon, type IconName } from "@/components/Icons";
import { PrimaryCta } from "@/components/PrimaryCta";
import { PetalLayer } from "@/components/PetalLayer";
import { BrandStatement } from "@/components/BrandStatement";
import { products } from "@/lib/products";
import { communityShots } from "@/lib/community";
import { site } from "@/lib/site";
import { layBy } from "@/lib/loyalty";

const rail: { href: string; label: string; icon: IconName }[] = [
  { href: "#story", label: "Our story", icon: "story" },
  { href: "#collection", label: "The collection", icon: "shop" },
  { href: "#lay-by", label: "Lay-by", icon: "calendar" },
  { href: "#community", label: "The community", icon: "people" },
  { href: "#join", label: "Join the list", icon: "mail" },
];

export default function Home() {
  const featured = products.slice(0, 3);

  return (
    <>
      {/* Signature entrance moment — homepage only, per the brief's own
          scope recommendation. Fixed/behind everything, zero layout impact. */}
      <PetalLayer />

      {/* Hero — full-bleed campaign poster, not a boxed product shot. The
          static image IS the LCP element (priority, no blur-in transition on
          it); only the already-painted image then drifts slightly on
          scroll, which never delays anything becoming visible or clickable. */}
      <section
        className="on-photo"
        style={{
          // The header above this isn't overlaid on the hero (unlike the
          // references) — it's a normal, sticky-but-in-flow nav bar, so the
          // hero's own height has to subtract its approximate height or the
          // CTA at the bottom ends up just past the first viewportful.
          position: "relative",
          minHeight: "calc(100svh - 4.75rem)",
          display: "flex",
          alignItems: "flex-end",
          overflow: "hidden",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div className="hero-media" style={{ position: "absolute", inset: 0 }}>
          <Image
            src="/gallery/community/gold-emblem-tee-hillside-front.jpg"
            alt=""
            aria-hidden="true"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
          <div className="hero-scrim" aria-hidden="true" />
          <div className="grain" aria-hidden="true" />
        </div>

        <Container
          style={{
            position: "relative",
            // Extra bottom padding clears the floating action pill and the
            // phone dock, which sit over the bottom of every page.
            padding: "clamp(3.5rem, 7vw, 6rem) clamp(1rem, 4vw, 3rem) 6.5rem",
            width: "100%",
          }}
        >
          <p className="eyebrow" style={{ color: "#f5ede0" }}>
            Est. {site.established} · Pietermaritzburg, South Africa
          </p>
          <h1
            className="display-huge"
            style={{
              fontSize: "clamp(3.2rem, min(11vw, 15svh), 8.5rem)",
              margin: "1rem 0 0",
              color: "#f5ede0",
              textShadow: "0 2px 24px rgba(11,11,12,0.35)",
            }}
          >
            {site.heroHeadline[0]}
            <br />
            <span style={{ color: "var(--gold-bright)" }}>{site.heroHeadline[1]}</span>
          </h1>
          <p
            style={{
              color: "#f5ede0",
              opacity: 0.85,
              maxWidth: "34rem",
              margin: "1.5rem 0 2rem",
            }}
          >
            {site.heroSub}
          </p>
          <p
            style={{
              color: "#f5ede0",
              fontSize: "1.05rem",
              margin: "-1rem 0 1.75rem",
            }}
          >
            For people who give a damn what they put on.
          </p>
          <PrimaryCta
            showSupport
            secondary={{ label: "or browse the collection", href: "/shop" }}
          />
          <HeroPanels featured={featured} />
        </Container>

        <nav className="glass side-rail" aria-label="On this page">
          {rail.map((r) => (
            <a key={r.href} href={r.href} aria-label={r.label}>
              <Icon name={r.icon} />
              <span className="side-rail__tip" aria-hidden="true">
                {r.label}
              </span>
            </a>
          ))}
        </nav>
      </section>

      <BrandStatement />

      {/* Story */}
      <Section
        id="story"
        eyebrow="Our story"
        title="Born in Pietermaritzburg. Made to mean something."
        lead="OKUHLE started in 2026 out of Mvundlweni, Pietermaritzburg — built on one idea: clothing should carry meaning as well as style. Every hoodie, tee and sweater carries the OKUHLE emblem, a mark of quality and identity worn by a growing community across KwaZulu-Natal."
      >
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: "0 0 2rem",
            display: "grid",
            gap: "0.85rem",
            maxWidth: "40rem",
          }}
        >
          {[
            "High-quality golf tees, tees, baggy fits, sweaters and hoodies",
            "Black, white and gold — a palette built to last, not to trend",
            "Lay-by available over 2–3 months, and bulk pricing on every line",
            "Made to order, sold direct — no middleman, no markup",
          ].map((point) => (
            <li key={point} style={{ display: "flex", gap: "0.75rem", color: "var(--fg-muted)" }}>
              <span style={{ color: "var(--accent)" }} aria-hidden>
                ◆
              </span>
              {point}
            </li>
          ))}
        </ul>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <Link className="btn" href="/shop">
            Explore the range
          </Link>
          <Link className="btn btn-ghost" href="/about">
            Read our full story
          </Link>
        </div>
      </Section>

      {/* Featured products */}
      <Section
        id="collection"
        eyebrow="The collection"
        title="Made to order, made for you"
        lead="Pick your colour and size — we confirm sizing and availability with you on WhatsApp before anything is made."
        background="var(--bg-sunken)"
      >
        <div
          style={{
            display: "grid",
            gap: "1.5rem",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          }}
        >
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div style={{ marginTop: "2.5rem" }}>
          <Link className="btn btn-ghost" href="/shop">
            View all pieces
          </Link>
        </div>
      </Section>

      {/* Lay-by */}
      <Section
        id="lay-by"
        eyebrow="Easy payment"
        title={`Pay over ${layBy.months} months`}
        lead="No interest, no admin fee, no credit check. Arranged with you directly on WhatsApp."
      >
        <div
          style={{
            display: "grid",
            gap: "1.5rem",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          }}
        >
          {[
            { t: "No interest", d: "The price you see is the price you pay — split over time." },
            { t: "No admin fee", d: "Nothing added for the convenience of paying it off." },
            { t: "Bulk pricing", d: "Ordering more than one piece? Ask on WhatsApp for a rate." },
          ].map((b) => (
            <div key={b.t} className="card" style={{ padding: "1.5rem" }}>
              <h3 style={{ margin: 0, fontSize: "1.4rem", color: "var(--accent)" }}>{b.t}</h3>
              <p style={{ color: "var(--fg-muted)", margin: "0.6rem 0 0", fontSize: "0.9rem" }}>
                {b.d}
              </p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "2.5rem" }}>
          <Link className="btn" href="/shipping#lay-by">
            How lay-by works
          </Link>
        </div>
      </Section>

      {/* Community — real customers, sent in rather than shot in studio. */}
      <Section
        id="community"
        eyebrow="The community"
        title="Worn in the wild"
        lead="Follow along and see OKUHLE out in KwaZulu-Natal — tag us and get featured."
        background="var(--bg-sunken)"
      >
        <div
          style={{
            display: "grid",
            gap: "1rem",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          }}
        >
          {[
            "woman-white-emblem-tee-outdoors.jpg",
            "toddler-yellow-longsleeve-bucket-hat-hallway.jpg",
            "terminator-tee-front.jpg",
            "at-the-beach.jpg",
            "okuhle-polo-pavilion-westville.jpg",
            "grey-emblem-tee-outdoor-jacket.jpg",
            "pink-tee-storefront.jpg",
            "woman-black-shorts-seaside-street.jpg",
          ]
            .map((file) => communityShots.find((s) => s.src.endsWith(file)))
            .filter((shot): shot is NonNullable<typeof shot> => Boolean(shot))
            .map((shot) => (
              <div
                key={shot.src}
                style={{
                  position: "relative",
                  aspectRatio: "1 / 1",
                  background: "#ffffff",
                  border: "1px solid var(--line)",
                  borderRadius: "20px",
                  overflow: "hidden",
                }}
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(max-width: 700px) 50vw, 25vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            ))}
        </div>
        <div style={{ marginTop: "2rem", display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          {site.socials.slice(0, 2).map((s) => (
            <a
              key={s.name}
              className="btn btn-ghost"
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Tag us on {s.name}
            </a>
          ))}
        </div>
      </Section>

      {/* Email */}
      <Section id="join" eyebrow="Stay close" title="First access to every drop">
        <EmailSignup />
      </Section>
    </>
  );
}
