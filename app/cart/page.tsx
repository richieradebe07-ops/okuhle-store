import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/Section";
import { payfastConfigured } from "@/lib/payfast";
import { CartView } from "./CartView";

export const metadata: Metadata = { title: "Cart", robots: { index: false } };

export default function CartPage() {
  return (
    <>
      <PageHeader
        eyebrow="Your order"
        title="Your cart"
        lead="Everything is made to order. Check your colours and sizes before you send it."
      />
      <Container style={{ padding: "clamp(2rem, 5vw, 3.5rem) clamp(1rem, 4vw, 3rem)" }}>
        <CartView checkoutEnabled={payfastConfigured()} />
      </Container>
    </>
  );
}
