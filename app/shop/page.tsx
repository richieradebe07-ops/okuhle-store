import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader, Container } from "@/components/Section";
import { CustomBanner } from "@/components/CustomFeature";
import { ShopGrid, ShopGridFromUrl } from "./ShopGrid";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Golf tees, tees, baggy fits, sweaters and hoodies — made to order in Pietermaritzburg.",
};

export default function ShopPage() {
  return (
    <>
      <PageHeader
        eyebrow="The collection"
        title="Shop OKUHLE"
        lead="Every piece is made to order. Pick a colour and size, and we'll confirm the details with you before anything is made."
      />
      <Container style={{ padding: "2rem clamp(1rem, 4vw, 3rem) 4rem" }}>
        <CustomBanner />
        {/* The page is static, so the full collection is in the HTML; filters from the link apply once it loads. */}
        <Suspense fallback={<ShopGrid />}>
          <ShopGridFromUrl />
        </Suspense>
      </Container>
    </>
  );
}
