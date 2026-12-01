import type { CSSProperties } from "react";
const paths = {
  trophy:
    "M8 3h8v5a4 4 0 0 1-8 0V3Zm0 2H4v2a4 4 0 0 0 5 4m7-6h4v2a4 4 0 0 1-5 4m-3 1v6m-4 3h8m-6-3h4",
  book: "M3 4c4-1 6 0 9 2 3-2 5-3 9-2v14c-4-1-6 0-9 2-3-2-5-3-9-2V4Zm9 2v14",
  bolt: "m14 2-11 12h7l-1 8 12-14h-8l1-6Z",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-6v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2",
  home: "m3 10 9-7 9 7v10h-6v-7H9v7H3V10Z",
  play: "m7 3 14 9-14 9V3Z",
  user: "M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm-8 18a8 8 0 0 1 16 0",
  settings:
    "M3 6h5m4 0h9M3 12h10m4 0h4M3 18h3m4 0h11M8 4h4v4H8V4Zm5 6h4v4h-4v-4Zm-7 6h4v4H6v-4Z",
  globe:
    "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 0c-5 5-5 15 0 20 5-5 5-15 0-20ZM3 9h18M3 15h18",
  flag: "M4 22V3c5-3 9 4 16 0v11c-7 4-11-3-16 0",
  check: "m4 12 5 5L20 6",
  shield: "m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5l8-3Zm-4 10 3 3 5-6",
  back: "m15 4-8 8 8 8",
  star: "m12 2 3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1 3-7Z",
  layers: "m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5",
};
export type IconName = keyof typeof paths;
export function Icon({
  name,
  size = 20,
  style,
}: {
  name: IconName;
  size?: number;
  style?: CSSProperties;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
    >
      <path d={paths[name]} />
    </svg>
  );
}
export function Brand() {
  return (
    <span className="brand">
      <svg aria-hidden="true" width="31" height="31" viewBox="0 0 32 32">
        <path d="M13 2h7l12 27h-9L15.7 12 9 28H0Z" fill="#A998FF" />
        <path d="m10 24 4-8 11 11 1 4Z" fill="#7661EE" />
      </svg>
      <span>
        Quiz<b>Arena</b>
      </span>
    </span>
  );
}
