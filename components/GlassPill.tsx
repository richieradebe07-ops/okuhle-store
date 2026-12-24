"use client";

import { useEffect, useRef } from "react";

/**
 * The bright pill that slides behind the active tab. Put it first inside a
 * .glass-tabs element whose tabs are .glass-tabs__tab, the active one marked
 * .is-active. Without JavaScript the active tab keeps a plain highlight.
 */
export function GlassPill({
  activeKey,
  followHover = false,
}: {
  /** Anything that changes when the active tab does. */
  activeKey: string;
  followHover?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const pill = ref.current;
    const bar = pill?.parentElement;
    if (!pill || !bar) return;

    const moveTo = (tab: HTMLElement | null) => {
      if (!tab || !tab.offsetWidth) {
        pill.style.opacity = "0";
        return;
      }
      pill.style.opacity = "1";
      pill.style.width = `${tab.offsetWidth}px`;
      pill.style.transform = `translateX(${tab.offsetLeft}px)`;
    };
    const rest = () => moveTo(bar.querySelector<HTMLElement>(".glass-tabs__tab.is-active"));
    const over = (e: Event) =>
      moveTo((e.target as HTMLElement).closest<HTMLElement>(".glass-tabs__tab"));

    bar.dataset.pill = "on";
    rest();
    const observer = new ResizeObserver(rest);
    observer.observe(bar);
    // Tabs change width when the web font arrives, without the bar resizing.
    bar.querySelectorAll(".glass-tabs__tab").forEach((t) => observer.observe(t));

    const hover = followHover && window.matchMedia("(hover: hover)").matches;
    if (hover) {
      bar.addEventListener("mouseover", over);
      bar.addEventListener("mouseleave", rest);
    }
    return () => {
      observer.disconnect();
      bar.removeEventListener("mouseover", over);
      bar.removeEventListener("mouseleave", rest);
    };
  }, [activeKey, followHover]);

  return <span ref={ref} className="glass-tabs__pill" aria-hidden="true" />;
}
