/** Working days, as published on the shipping page. The one place to change them. */
export const production = { min: 2, max: 3 };

export const deliveryZones = [
  { id: "local", label: "Pietermaritzburg & Durban", min: 1, max: 2 },
  { id: "metro", label: "Gauteng & other metros", min: 2, max: 4 },
  { id: "outlying", label: "Outlying areas & farms", min: 3, max: 7 },
] as const;

export const daysLabel = (d: { min: number; max: number }) => `${d.min}–${d.max} working days`;
