import { NextResponse } from "next/server";
import { buildCheckoutFields, payfastConfigured, processUrl } from "@/lib/payfast";
import { orderStore, hasDurableOrderStore } from "@/lib/orders";
import { getProduct } from "@/lib/products";
import { countPieces, describeLine, orderFields, strictLines, subtotal } from "@/lib/cart";
import { site } from "@/lib/site";

/**
 * Starts a PayFast checkout.
 *
 * The price is looked up from our own catalogue rather than taken from the
 * request — otherwise anyone could POST their own amount and buy a hoodie for
 * R1. The signature is computed here so the passphrase never reaches the
 * browser.
 */
export async function POST(request: Request) {
  if (!payfastConfigured()) {
    return NextResponse.json(
      { error: "Card checkout isn't switched on yet. Order on WhatsApp and we'll sort you out." },
      { status: 503 }
    );
  }

  // Refuse real money until orders can actually be persisted — without a
  // durable store the ITN cannot verify the amount it was asked to confirm.
  if (!hasDurableOrderStore() && process.env.NODE_ENV === "production") {
    console.error("[checkout] blocked: no durable order store configured");
    return NextResponse.json(
      { error: "Checkout is not available right now. Please order on WhatsApp." },
      { status: 503 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if ("items" in body) return cartCheckout(body);

  const { productId, colour, size, email } = body;
  if (typeof productId !== "string" || typeof colour !== "string" || typeof size !== "string") {
    return NextResponse.json({ error: "Pick a colour and size first." }, { status: 400 });
  }

  const product = getProduct(productId);
  if (!product || !product.active) {
    return NextResponse.json({ error: "That item isn't available." }, { status: 404 });
  }
  if (!product.colors.some((c) => c.name === colour)) {
    return NextResponse.json({ error: "That colour isn't available." }, { status: 400 });
  }
  if (!product.sizes.includes(size)) {
    return NextResponse.json({ error: "That size isn't available." }, { status: 400 });
  }

  const order = await orderStore().create({
    amount: product.price,
    productId: product.id,
    productName: product.name,
    colour,
    size,
    buyerEmail: typeof email === "string" ? email : undefined,
  });

  const fields = buildCheckoutFields({
    orderId: order.id,
    amount: order.amount,
    itemName: `${product.name} — ${colour}, ${size}`,
    itemDescription: `${product.name} in ${colour}, size ${size}. Made to order by OKUHLE.`,
    buyer: { email: order.buyerEmail },
  });

  return NextResponse.json({ action: processUrl(), fields, orderId: order.id });
}

/** Checkout for a whole cart: one order, one payment. */
async function cartCheckout(body: Record<string, unknown>) {
  const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

  const lines = strictLines(body.items, getProduct);
  if (!lines) {
    return fail("Something in your cart is no longer available. Refresh the page and try again.");
  }

  const buyer = (body.buyer ?? {}) as Record<string, unknown>;
  const text = (value: unknown, max: number) =>
    typeof value === "string" ? value.trim().slice(0, max) : "";
  const name = text(buyer.name, 100);
  const email = text(buyer.email, 200);
  const phone = text(buyer.phone, 20);
  const address = text(buyer.address, 300);

  if (name.length < 2) return fail("We need your name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Check your email address.");
  if (phone.replace(/\D/g, "").length < 9) return fail("Check your WhatsApp number.");

  let deliveryFee = 0;
  let deliveryAddress = `Collection in ${site.contact.location}`;
  if (body.delivery === "courier") {
    if (site.delivery.courierFee === null) {
      return fail("We quote courier delivery first. Please send this order on WhatsApp.");
    }
    if (address.length < 10) return fail("We need your full delivery address.");
    deliveryFee = site.delivery.courierFee;
    deliveryAddress = address;
  } else if (body.delivery !== "collect") {
    return fail("Choose collection or courier.");
  }

  const order = await orderStore().create({
    ...orderFields(lines),
    amount: subtotal(lines) + deliveryFee,
    buyerName: name,
    buyerEmail: email,
    buyerPhone: phone,
    deliveryAddress,
    deliveryFee,
  });

  const pieces = countPieces(lines);
  const [firstName, ...rest] = name.split(/\s+/);
  const fields = buildCheckoutFields({
    orderId: order.id,
    amount: order.amount,
    // PayFast allows 100 characters for the name and 255 for the description.
    itemName: `OKUHLE order, ${pieces} ${pieces === 1 ? "piece" : "pieces"}`,
    itemDescription: lines.map(describeLine).join(", ").slice(0, 250),
    buyer: { firstName, lastName: rest.join(" "), email },
  });

  return NextResponse.json({ action: processUrl(), fields, orderId: order.id });
}
