import type { Metadata } from "next";
import { Metamorphous } from "next/font/google";
import { CustomPhotos, mluja } from "@/components/CustomFeature";
import { Container, PageHeader } from "@/components/Section";
import { PrintStudio } from "./PrintStudio";

const print = Metamorphous({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-print" });

const description =
  "Coming soon: your name or your own words on the back of an Okuhle tee. Try your words and shirt colour now.";

export const metadata: Metadata = {
  title: "Custom Print Tee",
  description,
  openGraph: {
    title: "Your words on the back — OKUHLE",
    description,
    url: "/custom",
    images: [{ url: "/gallery/custom/custom-tee-link.jpg", width: 1200, height: 630, alt: "A custom Okuhle tee, front and back" }],
  },
};

export default function CustomPage() {
  return (
    <div className={print.variable}>
      <PageHeader
        eyebrow="Coming soon"
        title="Your words on the back"
        lead="You can't order this one yet, but you can try it. Type your words, pick a shirt colour and see how it looks."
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
              His name across the shoulders, a small OHY above it, and the Okuhle emblem on the front.
            </p>
          </div>
          <CustomPhotos />
        </div>
        <div className="custom-feature__inner">
          <div className="custom-feature__copy">
            <h2 className="display-huge">And one in black</h2>
            <p>
              MLUJA in white across the shoulders, with the Okuhle emblem on the chest and the sleeve.
            </p>
          </div>
          <CustomPhotos sides={mluja} />
        </div>
      </section>
    </div>
  );
}
