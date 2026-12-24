/** Small line icons for the glass navigation. Decorative: always label the control. */
const paths = {
  home: "M4 11.5 12 5l8 6.5M6 10v9h12v-9",
  shop: "m8.5 4-5 3 2 4 2-1v10h9V10l2 1 2-4-5-3c-.6 1.6-1.9 2.5-3.5 2.5S9.100 5.600 8.5 4Z",
  heart: "M12 19.500C7 16 4 13 4 9.500A4 4 0 0 1 12 8a4 4 0 0 1 8 1.500C20 13 17 16 12 19.500Z",
  cart: "M4 5h2l2 10h9l2-7H7M9.500 19.200v.1M16 19.200v.1",
  chat: "M5 19l1.200-3.600A7.500 7.500 0 1 1 9 18.200L5 19Z",
  story: "M5 5h6a2 2 0 0 1 1 1 2 2 0 0 1 1-1h6v13h-6a2 2 0 0 0-1 1 2 2 0 0 0-1-1H5V5Zm7 1v12",
  calendar: "M5 7h14v12H5V7Zm0 4h14M9 4.500V8m6-3.500V8",
  people: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-6 8c0-3.500 2.500-5 6-5s6 1.500 6 5m1-8a2.500 2.500 0 1 0-1-5m2 8.200c2.600.3 4 1.800 4 4.800",
  mail: "M4 6h16v12H4V6Zm0 1 8 6 8-6",
  pin: "M12 20c4-4.500 6-7.500 6-10a6 6 0 1 0-12 0c0 2.500 2 5.500 6 10Zm0-8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  clock: "M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm0-12v4l3 2",
  prev: "m14 6-6 6 6 6",
  next: "m10 6 6 6-6 6",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path d={paths[name]} />
    </svg>
  );
}
