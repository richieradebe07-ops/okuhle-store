import { sendEmail, emailConfig, type SendResult } from "./email";
import { formatRand, site } from "./site";
import type { Order } from "./orders";
import { describeOrder } from "./cart";

/**
 * The transactional emails, one typed function each.
 *
 * All of them swallow failures — a notification that doesn't send must never
 * roll back a payment that did. Callers are expected to log the result and
 * carry on.
 */

const DELIVERY_TIMES = [
  "Pietermaritzburg & Durban — 1–2 working days",
  "Gauteng & other metros — 2–4 working days",
  "Outlying areas — 3–7 working days",
];

function footer() {
  return [
    "",
    "—",
    `${site.name} · ${site.contact.address}`,
    `${site.contact.phoneDisplay} · ${site.contact.email}`,
    "Made to order in KwaZulu-Natal.",
  ].join("\n");
}

/** 1. Order confirmation → customer */
export async function sendOrderConfirmation(order: Order): Promise<SendResult> {
  if (!order.buyerEmail) return { ok: false, error: "order has no email" };
  const collecting = order.deliveryAddress?.startsWith("Collection") ?? false;

  return sendEmail({
    to: order.buyerEmail,
    subject: `Order ${order.id} confirmed — ${site.name}`,
    text: [
      `Thanks — we've got your order and your payment has cleared.`,
      "",
      `Order number: ${order.id}`,
      describeOrder(order),
      ...(order.deliveryAddress ? [`Delivery: ${order.deliveryAddress}`] : []),
      `Paid: ${formatRand(order.amount)}`,
      "",
      "WHAT HAPPENS NOW",
      "1. We make your piece. Everything is made to order, so allow 2–3 working days.",
      ...(collecting
        ? ["2. We message you on WhatsApp when it's ready, and agree a time to collect."]
        : [
            "2. We hand it to the courier and send you the tracking number on WhatsApp.",
            "3. It arrives:",
            ...DELIVERY_TIMES.map((d) => `   • ${d}`),
            "",
            "Those delivery times are estimates, not guarantees — couriers occasionally run late.",
          ]),
      "",
      `Anything wrong, or need to change a size? Message us on WhatsApp with your order`,
      `number and a person will answer.`,
      footer(),
    ].join("\n"),
  });
}

/**
 * 2. New order alert → owner.
 * The subject has to be readable on a phone lock screen, so the money and the
 * item come first and nothing else competes with them.
 */
export async function sendOwnerOrderAlert(
  order: Order,
  buyer?: { name?: string; phone?: string; address?: string }
): Promise<SendResult> {
  const { ownerEmail } = emailConfig();
  const item = describeOrder(order);
  // Mail servers cut very long subjects; the full list is in the email itself.
  const shortItem = item.length > 90 ? `${item.slice(0, 87)}…` : item;
  const who = buyer?.name ?? order.buyerEmail ?? "unknown buyer";

  return sendEmail({
    to: ownerEmail,
    subject: `New order — ${formatRand(order.amount)} ${shortItem} — ${who}`,
    text: [
      `NEW ORDER — ${formatRand(order.amount)} paid`,
      "",
      `Order:    ${item}`,
      ...(order.deliveryFee ? [`Delivery: ${formatRand(order.deliveryFee)} (included above)`] : []),
      `Order no: ${order.id}`,
      `PayFast:  ${order.pfPaymentId ?? "—"}`,
      "",
      "CUSTOMER",
      `Name:     ${buyer?.name ?? "—"}`,
      `Email:    ${order.buyerEmail ?? "—"}`,
      `Phone:    ${buyer?.phone ?? "—"}`,
      `Address:  ${buyer?.address ?? "— (confirm on WhatsApp)"}`,
      "",
      `Paid at:  ${order.paidAt ?? new Date().toISOString()}`,
      "",
      "Make it within 2–3 working days.",
    ].join("\n"),
    replyTo: order.buyerEmail,
  });
}
