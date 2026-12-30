"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import type { AccordionPanel } from "@/lib/community";

/**
 * Six community photos that spell OKUHLE. One is open; the rest are strips.
 * A mouse opens a panel by pointing at it and the keyboard by focusing it. On
 * touch the first tap opens it and the second follows the link.
 */
export function PhotoAccordion({ panels }: { panels: AccordionPanel[] }) {
  const [open, setOpen] = useState(0);
  const wasOpen = useRef(false);

  return (
    <ul className="accordion">
      {panels.map((p, i) => (
        <li
          key={p.src}
          data-open={i === open || undefined}
          style={{ "--x": p.x, "--y": p.y } as CSSProperties}
          onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
          onPointerDown={() => {
            wasOpen.current = i === open;
          }}
          onFocus={(e) => e.target.matches(":focus-visible") && setOpen(i)}
        >
          <Link
            href={p.href}
            onClick={(e) => {
              // detail is 0 when the click comes from the keyboard.
              if (e.detail && !wasOpen.current) {
                e.preventDefault();
                setOpen(i);
              }
            }}
          >
            <Image
              src={p.src}
              alt={p.alt}
              width={p.width}
              height={p.height}
              sizes="(max-width: 700px) 100vw, (max-width: 1200px) 60vw, 720px"
            />
            <span className="glass accordion__plate">
              <span className="accordion__info">
                <strong>{p.title}</strong>
                <span>{p.action}</span>
              </span>
              <span className="accordion__letter" aria-hidden="true">
                {p.letter}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
