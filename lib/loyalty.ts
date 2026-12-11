/** Lay-by framing. There is no loyalty/points program or paid membership tier. */
export const layBy = {
  months: 3,
  /** Lay-by is arranged over WhatsApp; nothing here bills anyone automatically. */
  note: "Pay it off over 3 months. No interest, no admin fee. Arranged on WhatsApp.",
} as const;

/** Monthly instalment for a lay-by, rounded up to whole rand. */
export function layByMonthly(priceRand: number, months: number = layBy.months) {
  return Math.ceil(priceRand / months);
}
