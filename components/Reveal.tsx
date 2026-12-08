"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Section-by-section scroll reveal — fade and a small rise as content enters
 * the viewport. The CSS (.reveal / .reveal.is-visible, including the
 * reduced-motion override that zeroes the transition entirely) already lived
 * in app/globals.css before this file existed; this is what actually wires
 * it up.
 *
 * IntersectionObserver rather than a scroll-timeline: unlike the hero
 * parallax or the homepage petal layer, this doesn't need a value
 * continuously linked to scroll position — it only ever needs to notice
 * "this has now entered the viewport" once, so the simpler, universally
 * supported tool is the right one here, not the more powerful one.
 *
 * Observing stops after the first reveal (unobserve), so a section never
 * re-triggers if it's scrolled past and back into view — this is an
 * entrance, not a repeating effect.
 */
type RevealTag = "div" | "section" | "article" | "li";

export function Reveal({
  children,
  as: Tag = "div",
  className,
}: {
  children: React.ReactNode;
  /** Element type to render — a <section> wrapping a whole page section, a <div> for a smaller piece. */
  as?: RevealTag;
  className?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  // No observer support at all — start visible rather than hidden behind a
  // feature that can never fire. A lazy initializer, not an effect: this is
  // a fact about the environment, known before first paint, not state that
  // needs synchronising after one.
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === "undefined");

  useEffect(() => {
    // The lazy initializer above already made us visible in this case —
    // constructing an IntersectionObserver here would throw.
    if (typeof IntersectionObserver === "undefined") return;
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.unobserve(el);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      // @ts-expect-error -- ref type varies with the chosen tag; the DOM methods used above don't.
      ref={ref}
      className={`reveal${visible ? " is-visible" : ""}${className ? ` ${className}` : ""}`}
    >
      {children}
    </Tag>
  );
}
