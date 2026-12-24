"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";

/** A row that swipes on phones and has arrows for a mouse or keyboard. */
export function Rail({ label, children }: { label: string; children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const prev = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      const start = el.scrollLeft < 8;
      const end = el.scrollLeft + el.clientWidth > el.scrollWidth - 8;
      // A button about to be disabled hands its focus to the other one.
      if (start && document.activeElement === prev.current) next.current?.focus();
      if (end && document.activeElement === next.current) prev.current?.focus();
      setEnds((was) => (was.start === start && was.end === end ? was : { start, end }));
    };
    const queue = () => {
      frame ||= requestAnimationFrame(read);
    };
    queue();
    el.addEventListener("scroll", queue, { passive: true });
    const observer = new ResizeObserver(queue);
    observer.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", queue);
      observer.disconnect();
    };
  }, []);

  function move(direction: 1 | -1) {
    const el = track.current;
    const item = el?.firstElementChild as HTMLElement | null;
    if (!el || !item) return;
    const width = item.getBoundingClientRect().width;
    el.scrollBy({ left: direction * Math.max(width, el.clientWidth * 0.75) });
  }

  return (
    <section className="rail" aria-label={label}>
      <div className="rail__track" ref={track} tabIndex={0} role="group" aria-label={label}>
        {children}
      </div>
      {!(ends.start && ends.end) && (
        <div className="rail__controls">
          <button ref={prev} className="round-btn" onClick={() => move(-1)} disabled={ends.start} aria-label="Back">
            <Icon name="prev" size={18} />
          </button>
          <button ref={next} className="round-btn" onClick={() => move(1)} disabled={ends.end} aria-label="More">
            <Icon name="next" size={18} />
          </button>
        </div>
      )}
    </section>
  );
}
