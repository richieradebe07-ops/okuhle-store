/**
 * The commitment ladder.
 *
 * Each visitor state gets exactly one primary call to action — the next rung,
 * never the top of the ladder. A first-time visitor is asked for an email, not
 * a R400 hoodie. There is no account system, so this is just the two rungs
 * that are actually reachable: anonymous, and on the mailing list.
 */
export type VisitorState = "anonymous" | "subscribed";

export type Rung = {
  label: string;
  href: string;
  /** Shown under the CTA where there's room. */
  support?: string;
};

export const ladder: Record<VisitorState, Rung> = {
  anonymous: {
    label: "Join the list",
    href: "/#join",
    support: "First access to the next drop.",
  },
  subscribed: {
    label: "Shop the collection",
    href: "/shop",
    support: "Made to order, in your colour and size.",
  },
};

export function rungFor(state: VisitorState): Rung {
  return ladder[state];
}

export function resolveState(input: { subscribed: boolean }): VisitorState {
  return input.subscribed ? "subscribed" : "anonymous";
}
