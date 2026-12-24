"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { flushSync } from "react-dom";
import { GlassPill } from "@/components/GlassPill";
import { ProductTile } from "@/components/ProductTile";
import { browse, browseUrl, readBrowse, sorts, type Browse } from "@/lib/browse";
import { colourFamilies } from "@/lib/colours";
import { categories, products } from "@/lib/products";

/** Reads the filters from the link, so a filtered view can be shared. */
export function ShopGridFromUrl() {
  return <ShopGrid initial={readBrowse(useSearchParams())} />;
}

const everything: Browse = { type: "all", colour: "all", sort: "featured" };

export function ShopGrid({ initial = everything }: { initial?: Browse }) {
  const [view, setView] = useState(initial);
  const visible = browse(products, view);
  const filtered = view.type !== "all" || view.colour !== "all";

  function show(change: Partial<Browse>) {
    const next = { ...view, ...change };
    window.history.replaceState(null, "", browseUrl(next));
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !document.startViewTransition) return setView(next);
    document.startViewTransition(() => flushSync(() => setView(next)));
  }

  return (
    <>
      <div className="glass glass-tabs shop-tabs" role="group" aria-label="Filter by piece">
        <GlassPill activeKey={view.type} />
        {categories.map((c) => (
          <button
            key={c.id}
            className={`glass-tabs__tab${view.type === c.id ? " is-active" : ""}`}
            onClick={(e) => {
              e.currentTarget.scrollIntoView({ block: "nearest", inline: "center" });
              show({ type: c.id });
            }}
            aria-pressed={view.type === c.id}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="shop-tools">
        <div className="shop-colours" role="group" aria-label="Filter by colour">
          {colourFamilies.map((f) => {
            const on = view.colour === f.id;
            return (
              <button
                key={f.id}
                className="colour-chip"
                aria-pressed={on}
                onClick={() => show({ colour: on ? "all" : f.id })}
              >
                <span style={{ background: f.hex }} aria-hidden="true" />
                {f.label}
              </button>
            );
          })}
        </div>
        <label className="shop-sort">
          <span className="sr-only">Sort by</span>
          <select value={view.sort} onChange={(e) => show({ sort: e.target.value })}>
            {sorts.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="shop-count">
        <span role="status">
          {visible.length === 1 ? "1 piece" : `${visible.length} pieces`}
        </span>
        {filtered && (
          <button
            className="text-btn"
            onClick={() => show({ type: "all", colour: "all" })}
          >
            Clear filters
          </button>
        )}
      </p>

      {visible.length > 0 ? (
        <div className="tile-grid tile-grid--animated">
          {visible.map((p, i) => (
            <ProductTile key={p.id} product={p} colourFamily={view.colour} priority={i < 2} />
          ))}
        </div>
      ) : (
        <div className="card empty-note">
          <p>We don&apos;t make that piece in that colour yet.</p>
          <button className="btn btn-ghost" onClick={() => show({ type: "all" })}>
            See everything in that colour
          </button>
        </div>
      )}
    </>
  );
}
