"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Field, Notice } from "@/components/FormShell";
import {
  describeLine, lineKey, MAX_QTY, qualifiesForBulk, subtotal, type DeliveryMethod,
} from "@/lib/cart";
import { formatRand, site, whatsappLink } from "@/lib/site";
import { startPayment } from "@/lib/startPayment";
import { cart, useCart } from "@/lib/useCart";

export function CartView({ checkoutEnabled }: { checkoutEnabled: boolean }) {
  const { items, lines, ready } = useCart();
  const [delivery, setDelivery] = useState<DeliveryMethod>("collect");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // Coming back from PayFast with the back button restores this page as it was.
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => e.persisted && setBusy(false);
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  if (!ready) return <p style={{ color: "var(--fg-muted)" }}>Loading your cart…</p>;

  if (lines.length === 0) {
    return (
      <div className="card" style={{ padding: "2rem", maxWidth: "32rem" }}>
        <p style={{ margin: 0 }}>Your cart is empty.</p>
        <Link className="btn" href="/shop" style={{ marginTop: "1.5rem" }}>
          Browse the collection
        </Link>
      </div>
    );
  }

  const { courierFee } = site.delivery;
  const courier = delivery === "courier";
  const quoteNeeded = courier && courierFee === null;
  const total = subtotal(lines) + (courier ? courierFee ?? 0 : 0);
  const canPayOnline = checkoutEnabled && !quoteNeeded;

  const message = [
    `Hi ${site.name}! I'd like to order:`,
    "",
    ...lines.map((l) => `• ${describeLine(l)}: ${formatRand(l.lineTotal)}`),
    "",
    courier
      ? `Delivery: courier${courierFee === null ? " (please quote me)" : `, ${formatRand(courierFee)}`}`
      : `Delivery: I'll collect in ${site.contact.location}`,
    `Total${quoteNeeded ? " before delivery" : ""}: ${formatRand(total)}`,
    "",
    "Please confirm availability.",
  ].join("\n");

  async function pay(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      await startPayment(
        {
          items,
          delivery,
          buyer: {
            name: form.get("name"),
            email: form.get("email"),
            phone: form.get("phone"),
            address: form.get("address"),
          },
        },
        cart.rememberOrder
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not start checkout.");
      setBusy(false);
    }
  }

  return (
    <div className="cart-layout">
      <ul className="cart-lines" aria-label="Pieces in your cart">
        {lines.map((l) => {
          const key = lineKey(l);
          const image = l.product.colors.find((c) => c.name === l.colour)?.image;
          const name = `${l.product.name}, ${l.colour}, ${l.size}`;
          return (
            <li key={key} className="card cart-line">
              <span className="cart-line__thumb">
                {image && <Image src={image} alt="" fill sizes="96px" style={{ objectFit: "contain" }} />}
              </span>
              <div className="cart-line__info">
                <Link href={`/shop/${l.productId}`} className="cart-line__name">
                  {l.product.name}
                </Link>
                <span className="cart-line__meta">
                  {l.colour} · {l.size} · {formatRand(l.product.price)} each
                </span>
                <div className="cart-line__controls">
                  <div className="stepper" role="group" aria-label={`Quantity of ${name}`}>
                    <button
                      onClick={() => cart.setQty(key, l.qty - 1)}
                      disabled={l.qty <= 1}
                      aria-label={`One less ${name}`}
                    >
                      −
                    </button>
                    <span aria-live="polite">{l.qty}</span>
                    <button
                      onClick={() => cart.setQty(key, l.qty + 1)}
                      disabled={l.qty >= MAX_QTY}
                      aria-label={`One more ${name}`}
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="text-btn"
                    onClick={() => cart.remove(key)}
                    aria-label={`Remove ${name}`}
                  >
                    Remove
                  </button>
                </div>
              </div>
              <strong className="cart-line__total">{formatRand(l.lineTotal)}</strong>
            </li>
          );
        })}
      </ul>

      <section className="glass cart-summary" aria-label="Order summary">
        <h2 style={{ margin: 0, fontSize: "1.7rem" }}>Summary</h2>

        <fieldset className="cart-delivery">
          <legend>How would you like to get it?</legend>
          <label>
            <input
              type="radio"
              name="delivery"
              checked={!courier}
              onChange={() => setDelivery("collect")}
            />
            <span>
              Collect in {site.contact.location}
              <small>Free. We agree a time on WhatsApp.</small>
            </span>
          </label>
          <label>
            <input
              type="radio"
              name="delivery"
              checked={courier}
              onChange={() => setDelivery("courier")}
            />
            <span>
              Courier, anywhere in South Africa
              <small>
                {courierFee === null
                  ? "Flat national rate, quoted before you pay."
                  : `${formatRand(courierFee)} flat rate.`}
              </small>
            </span>
          </label>
        </fieldset>

        <dl className="cart-totals">
          <div>
            <dt>Pieces</dt>
            <dd>{formatRand(subtotal(lines))}</dd>
          </div>
          <div>
            <dt>Delivery</dt>
            <dd>{!courier ? "Free" : courierFee === null ? "To be quoted" : formatRand(courierFee)}</dd>
          </div>
          <div className="cart-totals__total">
            <dt>{quoteNeeded ? "Total before delivery" : "Total"}</dt>
            <dd>{formatRand(total)}</dd>
          </div>
        </dl>

        {qualifiesForBulk(lines) && (
          <p className="cart-hint">
            You have enough pieces for bulk pricing. Send the order on WhatsApp and we&apos;ll quote
            you the lower price.
          </p>
        )}

        {canPayOnline && (
          <form onSubmit={pay} style={{ marginTop: "1.5rem" }}>
            <Field label="Full name">
              <input type="text" name="name" autoComplete="name" required maxLength={100} />
            </Field>
            <Field label="Email" hint="For your confirmation, and to track the order.">
              <input type="email" name="email" autoComplete="email" required maxLength={200} />
            </Field>
            <Field label="WhatsApp number">
              <input type="tel" name="phone" autoComplete="tel" required maxLength={20} />
            </Field>
            {courier && (
              <Field label="Delivery address">
                <textarea
                  name="address"
                  autoComplete="street-address"
                  required
                  rows={3}
                  minLength={10}
                  maxLength={300}
                />
              </Field>
            )}
            {error && <Notice tone="error">{error}</Notice>}
            <button className="btn" type="submit" disabled={busy} style={{ width: "100%" }}>
              {busy ? "Taking you to PayFast…" : `Pay ${formatRand(total)} with PayFast`}
            </button>
          </form>
        )}

        <a
          className={canPayOnline ? "btn btn-ghost" : "btn"}
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          style={{ width: "100%", marginTop: canPayOnline ? "0.75rem" : "1.5rem" }}
        >
          {canPayOnline ? "Or order on WhatsApp" : "Send order on WhatsApp"}
        </a>
        <p className="cart-small">
          {canPayOnline
            ? "PayFast handles your payment. We never see your card details. "
            : "WhatsApp opens with your order typed out. You pay once we've confirmed it. "}
          See our <Link href="/terms">terms</Link> on returns.
        </p>
      </section>
    </div>
  );
}
