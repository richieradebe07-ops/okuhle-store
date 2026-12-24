import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/Section";
import { FitBuilder } from "./FitBuilder";

export const metadata: Metadata = {
  title: "Build a fit",
  description: "Put a hat, a top and shorts together, see the look, and add the lot to your cart.",
};

export default function FitPage() {
  return (
    <>
      <PageHeader
        eyebrow="Mix and match"
        title="Build a fit"
        lead="Put a full look together, see the price, and add the lot to your cart in one go."
      />
      <Container style={{ padding: "2rem clamp(1rem, 4vw, 3rem) 4rem" }}>
        <FitBuilder />
      </Container>
    </>
  );
}
