"use client";

import { useState } from "react";
import { Icon } from "./Icons";

/** The phone's own share sheet where there is one, otherwise copies the link. */
export function ShareButton({ title, path }: { title: string; path: string }) {
  const [note, setNote] = useState("");

  async function share() {
    const url = new URL(path, window.location.origin).href;
    try {
      if (navigator.share) return await navigator.share({ title, url });
      await navigator.clipboard.writeText(url);
      setNote("Link copied");
    } catch (err) {
      // Closing the share sheet is not a failure.
      if (!(err instanceof DOMException && err.name === "AbortError")) setNote("Could not share");
    }
  }

  return (
    <button type="button" className="text-link share-btn" onClick={share}>
      <Icon name="share" size={18} />
      <span role="status">{note || "Share"}</span>
    </button>
  );
}
