"use client";

import Image from "next/image";
import { useState } from "react";
import type { CommunityShot } from "@/lib/community";
import { Icon } from "./Icons";
import { Rail } from "./Rail";
import { Sheet } from "./Sheet";

/** Customer photos in a row. Tapping one opens it full size. */
export function CommunityRail({ shots, label }: { shots: CommunityShot[]; label: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const shot = open === null ? null : shots[open];
  const step = (by: number) =>
    setOpen((i) => (i === null ? i : (i + by + shots.length) % shots.length));

  return (
    <>
      <Rail label={label}>
        {shots.map((s, i) => (
          <button
            key={s.src}
            type="button"
            className="shot"
            onClick={() => setOpen(i)}
            aria-label={`Open photo: ${s.alt}`}
          >
            <Image src={s.src} alt="" fill sizes="(max-width: 700px) 70vw, 300px" />
          </button>
        ))}
      </Rail>

      {shot && (
        <Sheet label="Community photo" className="lightbox" onClose={() => setOpen(null)}>
          <div className="lightbox__photo">
            <Image key={shot.src} src={shot.src} alt={shot.alt} fill sizes="(max-width: 700px) 100vw, 600px" />
          </div>
          <div className="lightbox__bar">
            <button className="round-btn" onClick={() => step(-1)} aria-label="Previous photo">
              <Icon name="prev" size={18} />
            </button>
            <p aria-live="polite">{shot.alt}</p>
            <button className="round-btn" onClick={() => step(1)} aria-label="Next photo">
              <Icon name="next" size={18} />
            </button>
          </div>
        </Sheet>
      )}
    </>
  );
}
