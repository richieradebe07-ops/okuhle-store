"use client";

import { useState } from "react";
import { daysLabel, deliveryZones, production } from "@/lib/delivery";
import { site } from "@/lib/site";
import { Icon } from "./Icons";

/** Adds production and courier time together, which the shopper would otherwise have to do. */
export function DeliveryEstimate() {
  const [id, setId] = useState<string>(deliveryZones[0].id);
  const zone = deliveryZones.find((z) => z.id === id) ?? deliveryZones[0];
  const total = { min: production.min + zone.min, max: production.max + zone.max };

  return (
    <div className="estimate">
      <label>
        <span className="field-label">When will it arrive?</span>
        <select value={id} onChange={(e) => setId(e.target.value)}>
          {deliveryZones.map((z) => (
            <option key={z.id} value={z.id}>
              {z.label}
            </option>
          ))}
        </select>
      </label>
      <p aria-live="polite">
        <Icon name="truck" />
        <span>
          <strong>About {daysLabel(total)}</strong> by courier once your order is confirmed:{" "}
          {production.min}–{production.max} to make it, {zone.min}–{zone.max} to deliver.
        </span>
      </p>
      <p>
        <Icon name="pin" />
        <span>Or collect free in {site.contact.location}.</span>
      </p>
    </div>
  );
}
