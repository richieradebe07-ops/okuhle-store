"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { inkOn } from "@/lib/colours";
import { products } from "@/lib/products";
import { formatRand } from "@/lib/site";
import { Container } from "./Section";
import { Swatches } from "./ProductOptions";

/** Pieces with enough colours to be worth playing with. */
const pieces = products.filter((p) => p.active && p.colors.length >= 6);

/** The section takes on whatever colour the visitor picks. */
export function ColourStudio() {
  const [piece, setPiece] = useState(pieces.find((p) => p.id === "hoodie") ?? pieces[0]);
  const [name, setName] = useState("Mustard");
  // Keep the colour when switching pieces if the new one comes in it.
  const colour = piece.colors.find((c) => c.name === name) ?? piece.colors[0];

  return (
    <section
      className="studio"
      aria-label="Try the colours"
      style={{ "--studio": colour.hex, "--studio-ink": inkOn(colour.hex) } as React.CSSProperties}
    >
      <Container>
        <div className="studio__grid">
          <div className="studio__copy">
            <h2>Pick your colour</h2>
            <p className="studio__name display-huge" aria-live="polite">
              {colour.name}
            </p>
            <Swatches
              colours={piece.colors}
              active={colour.name}
              onPick={(c) => setName(c.name)}
            />
            <div className="studio__pieces" role="group" aria-label="Piece">
              {pieces.map((p) => (
                <button key={p.id} aria-pressed={p === piece} onClick={() => setPiece(p)}>
                  {p.name}
                </button>
              ))}
            </div>
            <Link
              className="btn studio__cta"
              href={`/shop/${piece.id}?colour=${encodeURIComponent(colour.name)}`}
            >
              Get this one, {formatRand(piece.price)}
            </Link>
          </div>
          <div className="studio__photo">
            {colour.image && (
              <Image
                key={colour.image}
                src={colour.image}
                alt={`${piece.name} in ${colour.name}`}
                fill
                sizes="(max-width: 900px) 100vw, 560px"
              />
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
