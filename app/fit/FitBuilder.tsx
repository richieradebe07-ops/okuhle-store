"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/Icons";
import { Sizes, Swatches } from "@/components/ProductOptions";
import { layBy, layByMonthly } from "@/lib/loyalty";
import { products, wornOn, type Product } from "@/lib/products";
import { formatRand, site, whatsappLink } from "@/lib/site";
import { cart, setCartDrawer } from "@/lib/useCart";

type Slot = "head" | "top" | "bottom";
type Pick = { id: string; colour: string; size: string | null };

const slots: { id: Slot; label: string; options: Product[] }[] = (
  [
    ["head", "Headwear"],
    ["top", "Top"],
    ["bottom", "Shorts"],
  ] as const
).map(([id, label]) => ({
  id,
  label,
  options: products.filter((p) => p.active && wornOn(p) === id),
}));

const any = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

export function FitBuilder() {
  const [fit, setFit] = useState<Record<Slot, Pick | null>>({
    head: { id: "cap", colour: "Black", size: "One Size" },
    top: { id: "t-shirt", colour: "Cream", size: null },
    bottom: { id: "shorts", colour: "Black", size: null },
  });
  const [error, setError] = useState("");

  const chosen = slots.flatMap(({ id, options }) => {
    const pick = fit[id];
    const product = pick && options.find((p) => p.id === pick.id);
    if (!pick || !product) return [];
    const colour = product.colors.find((c) => c.name === pick.colour) ?? product.colors[0];
    return [{ slot: id, product, colour, size: pick.size }];
  });
  const total = chosen.reduce((sum, c) => sum + c.product.price, 0);

  function change(slot: Slot, pick: Pick | null) {
    setFit((f) => ({ ...f, [slot]: pick }));
    setError("");
  }

  /** Swaps the piece but keeps the colour and size where the new one has them. */
  function swap(slot: Slot, product: Product) {
    const was = fit[slot];
    change(slot, {
      id: product.id,
      colour: (product.colors.find((c) => c.name === was?.colour) ?? product.colors[0]).name,
      size:
        product.sizes.length === 1
          ? product.sizes[0]
          : product.sizes.find((s) => s === was?.size) ?? null,
    });
  }

  function shuffle() {
    setFit((f) => {
      const next = { ...f };
      for (const { id, options } of slots) {
        const product = any(options);
        next[id] = {
          id: product.id,
          colour: any(product.colors).name,
          size:
            product.sizes.length === 1
              ? product.sizes[0]
              : product.sizes.find((s) => s === f[id]?.size) ?? null,
        };
      }
      return next;
    });
    setError("");
  }

  function addAll() {
    const missing = chosen.filter((c) => !c.size).map((c) => c.product.name.toLowerCase());
    if (missing.length > 0) return setError(`Pick a size for the ${missing.join(" and ")} first.`);
    const problem = cart.add(
      ...chosen.map((c) => ({
        productId: c.product.id,
        colour: c.colour.name,
        size: c.size as string,
        qty: 1,
      }))
    );
    setError(problem ?? "");
    if (!problem) setCartDrawer(true);
  }

  const message = [
    `Hi ${site.name}! What do you think of this fit?`,
    "",
    ...chosen.map(
      (c) => `• ${c.product.name} in ${c.colour.name}${c.size ? `, ${c.size}` : ""}: ${formatRand(c.product.price)}`
    ),
    "",
    `Total before delivery: ${formatRand(total)}`,
  ].join("\n");

  return (
    <div className="fit">
      <div className="fit__stage">
        <div className="fit__look">
          {chosen.map((c) => (
            <div key={c.slot} className={`fit__piece fit__piece--${c.slot}`}>
              {c.colour.image && (
                <Image
                  key={c.colour.image}
                  src={c.colour.image}
                  alt={`${c.product.name} in ${c.colour.name}`}
                  fill
                  preload={c.slot === "top"}
                  sizes="(max-width: 900px) 70vw, 400px"
                />
              )}
            </div>
          ))}
          {chosen.length === 0 && <p className="fit__empty">Add a piece to start your fit.</p>}
        </div>
        <button type="button" className="btn btn-ghost fit__shuffle" onClick={shuffle}>
          <Icon name="shuffle" size={18} />
          Surprise me
        </button>
      </div>

      <div className="fit__panel">
        {slots.map(({ id, label, options }) => {
          const current = chosen.find((c) => c.slot === id);
          return (
            <fieldset key={id} className="fit__slot">
              <legend>{label}</legend>
              <div className="fit__choices">
                {options.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="size"
                    aria-pressed={current?.product === p}
                    onClick={() => swap(id, p)}
                  >
                    {p.name}
                  </button>
                ))}
                <button
                  type="button"
                  className="size"
                  aria-pressed={!current}
                  onClick={() => change(id, null)}
                >
                  None
                </button>
              </div>
              {current && (
                <>
                  <Swatches
                    colours={current.product.colors}
                    active={current.colour.name}
                    onPick={(c) =>
                      change(id, { id: current.product.id, colour: c.name, size: current.size })
                    }
                  />
                  {current.product.sizes.length > 1 && (
                    <Sizes
                      sizes={current.product.sizes}
                      active={current.size}
                      onPick={(s) =>
                        change(id, { id: current.product.id, colour: current.colour.name, size: s })
                      }
                    />
                  )}
                </>
              )}
            </fieldset>
          );
        })}

        <div className="glass fit__total">
          <p>
            <span>The full fit</span>
            <strong>{formatRand(total)}</strong>
          </p>
          {chosen.length > 0 && (
            <p className="muted-small">
              or {formatRand(layByMonthly(total))} a month over {layBy.months} months on lay-by
            </p>
          )}
          <p role="status" className="cart-note" data-error="">
            {error}
          </p>
          <button
            type="button"
            className="btn btn-wide"
            onClick={addAll}
            disabled={chosen.length === 0}
          >
            Add the fit to cart
          </button>
          {chosen.length > 0 && (
            <a className="text-link" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
              <Icon name="chat" size={18} />
              Ask us about this fit
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
