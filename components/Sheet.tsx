"use client";

import { useLayoutEffect, useRef } from "react";
import { Icon } from "./Icons";

/**
 * A modal on the native <dialog>: the browser handles focus, Esc and the back
 * gesture. Mount it to open it; `onClose` is where the parent unmounts it.
 * A button inside can close it with <form method="dialog">.
 */
export function Sheet({
  label,
  side = "center",
  className = "",
  onClose,
  children,
}: {
  label: string;
  side?: "center" | "right";
  className?: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  // A layout effect, because its cleanup still runs with the dialog in the page:
  // closing it there is what hands focus back to the button that opened it.
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  const close = () => ref.current?.close();

  /** Safari has no closedby yet, so a tap on the backdrop is handled here. */
  function onBackdrop(e: React.MouseEvent<HTMLDialogElement>) {
    if ("closedBy" in HTMLDialogElement.prototype || e.target !== e.currentTarget) return;
    const r = e.currentTarget.getBoundingClientRect();
    const inside =
      e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) close();
  }

  return (
    <dialog
      ref={ref}
      {...{ closedby: "any" }}
      aria-label={label}
      className={`sheet sheet--${side} ${className}`}
      onClose={(e) => e.target === e.currentTarget && !e.currentTarget.open && onClose()}
      onClick={onBackdrop}
    >
      <button type="button" className="icon-btn sheet__close" onClick={close} aria-label="Close">
        <Icon name="close" size={18} />
      </button>
      {children}
    </dialog>
  );
}
