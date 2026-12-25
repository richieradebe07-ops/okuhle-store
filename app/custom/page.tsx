import type { Metadata } from "next";
import { Metamorphous } from "next/font/google";
import { CustomPhotos } from "@/components/CustomFeature";
import { Container, PageHeader } from "@/components/Section";
import { daysLabel, production } from "@/lib/delivery";
import { PrintStudio } from "./PrintStudio";

const print = Metamorphous({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-print" });

const description =
  "Put your name or your own words on the back of an Okuhle tee. Choose the shirt colour, see it, and order on WhatsApp.";

export const metadata: Metadata = {
  title: "Custom Print Tee",
  description,
  openGraph: {
    title: "Your words on the back — OKUHLE",
    description,
    url: "/custom",
    images: [{ url: "/gallery/custom/link-preview.jpg", width: 1200, height: 630, alt: "A custom Okuhle tee, front and back" }],
  },
};

export default function CustomPage() {
  return (
    <div className={print.variable}>
      <PageHeader
        eyebrow="Custom print"
        title="Your words on the back"
        lead="Type what you want printed and pick the shirt colour. The Okuhle emblem stays on the front."
      />
      <Container style={{ padding: "2rem clamp(1rem, 4vw, 3rem) 4rem" }}>
        <PrintStudio />
      </Container>
      <section className="custom-feature" aria-labelledby="custom-real-title">
        <div className="custom-feature__inner">
          <div className="custom-feature__copy">
            <h2 id="custom-real-title" className="display-huge">
              One we made for Richard
            </h2>
            <p>
              His name across the shoulders, a small OHY above it, and the emblem on the front. Every
              piece is made to order in {daysLabel(production)}, once we&apos;ve agreed the details
              with you.
            </p>
          </div>
          <CustomPhotos />
        </div>
      </section>
    </div>
  );
}
