import Link from "next/link";
import Image from "next/image";
import { Container, Section } from "@/components/Section";
import { ProductTile } from "@/components/ProductTile";
import { ColourStudio } from "@/components/ColourStudio";
import { CommunityRail } from "@/components/CommunityRail";
import { EmailSignup } from "@/components/EmailSignup";
import { CustomFeature } from "@/components/CustomFeature";
import { HeroPanels } from "@/components/HeroPanels";
import { Icon, type IconName } from "@/components/Icons";
import { PhotoAccordion } from "@/components/PhotoAccordion";
import { PetalLayer } from "@/components/PetalLayer";
import { BrandStatement } from "@/components/BrandStatement";
import { getProduct, type Product } from "@/lib/products";
import { communityAccordion, communityHighlights } from "@/lib/community";
import { daysLabel, production } from "@/lib/delivery";
import { site } from "@/lib/site";
import { layBy } from "@/lib/loyalty";

const FEATURED = ["hoodie", "t-shirt", "golf-tee", "cap"];

const steps = [
  { t: "Pick your piece", d: "Choose the colour and size, and add it to your cart." },
  { t: "We confirm it with you", d: "Sizing, availability and the full price, before you pay anything." },
  { t: "We make it", d: `Your piece is made for you in ${daysLabel(production)}.` },
  { t: "Collect or courier", d: `Collect free in ${site.contact.location}, or we courier it anywhere in South Africa.` },
];

const rail: { href: string; label: string; icon: IconName }[] = [
  { href: "#collection", label: "The collection", icon: "shop" },
  { href: "#story", label: "Our story", icon: "story" },
  { href: "#lay-by", label: "Lay-by", icon: "calendar" },
  { href: "#community", label: "The community", icon: "people" },
  { href: "#join", label: "Join the list", icon: "mail" },
];

export default function Home() {
  const featured = FEATURED.map(getProduct).filter((p): p is Product => Boolean(p));

  return (
    <>
      {/* Signature entrance moment — homepage only, per the brief's own
          scope recommendation. Fixed/behind everything, zero layout impact. */}
      <PetalLayer />

      {/* Hero. The campaign photo is portrait, so it fills a phone screen and
          sits to the right on wide ones, where stretching it across the page
          would blur it and put the headline over his face. */}
      <section className="on-photo hero">
        <div className="hero-media">
          <Image
            src="/gallery/community/toddler-yellow-longsleeve-bucket-hat-hallway.jpg"
            alt=""
            aria-hidden="true"
            fill
            preload
            sizes="(max-width: 640px) 100vw, 60vw"
          />
          <div className="hero-scrim" aria-hidden="true" />
          <div className="grain" aria-hidden="true" />
        </div>

        <Container style={{ position: "relative", width: "100%" }}>
          <div className="hero__copy">
            <p className="eyebrow">
              Est. {site.established} · Pietermaritzburg, South Africa
            </p>
            <h1 className="display-huge">
              {site.heroHeadline[0]}
              <br />
              <span>{site.heroHeadline[1]}</span>
            </h1>
            <p className="hero__lead">
              Okuhle means “something beautiful” in Zulu. Streetwear in the colour you choose, made
              to order in KwaZulu-Natal.
            </p>
            <div className="hero__actions">
              <Link className="btn" href="/shop">
                Shop the collection
              </Link>
              <Link className="btn btn-ghost" href="/fit">
                Build a fit
              </Link>
            </div>
          </div>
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

      {/* Carries straight on from the hero: same dark ground, same glass. */}
      <section className="on-photo accordion-band" aria-label="OKUHLE, worn in KwaZulu-Natal">
        <Container>
          <PhotoAccordion panels={communityAccordion} />
        </Container>
      </section>

      <CustomFeature />

      <Section
        id="collection"
        eyebrow="The collection"
        title="Made to order, made for you"
        lead="Tap a colour to see the piece in it."
      >
        <div className="tile-grid">
          {featured.map((p) => (
            <ProductTile key={p.id} product={p} />
          ))}
        </div>
        <div style={{ marginTop: "2.5rem" }}>
          <Link className="btn btn-ghost" href="/shop">
            View all pieces
          </Link>
        </div>
      </Section>

      <ColourStudio />

      <BrandStatement />

      <Section id="story">
        <div className="story">
          <div className="story__photo">
            <Image
              src="/gallery/community/man-black-polo-shorts-parking-lot.jpg"
              alt="A man wearing the black OKUHLE polo and shorts"
              fill
              sizes="(max-width: 900px) 100vw, 480px"
            />
          </div>
          <div>
            <p className="eyebrow">Our story</p>
            <h2>Born in Pietermaritzburg. Made to mean something.</h2>
            <p>
              OKUHLE started in {site.established} out of Mvundlweni, Pietermaritzburg, built on one
              idea: clothing should carry meaning as well as style. Every hoodie, tee and sweater
              carries the OKUHLE emblem, a mark of quality and identity worn by a growing community
              across KwaZulu-Natal.
            </p>
            <p>Made to order and sold direct. No middleman, no markup.</p>
            <Link className="btn btn-ghost" href="/about">
              Read our full story
            </Link>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="How it works"
        title="From your pick to your door"
        background="var(--bg-sunken)"
      >
        <ol className="steps">
          {steps.map((s) => (
            <li key={s.t}>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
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
              <h3 style={{ margin: 0, fontSize: "1.4rem", color: "var(--accent-text)" }}>{b.t}</h3>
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
        <CommunityRail shots={communityHighlights} label="Community photos" />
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
