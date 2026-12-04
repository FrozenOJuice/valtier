const paths = {
  search: "M20.5 20.5 15.7 15.7 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0",
  wishlist:
    "M20.8 4.9a5.2 5.2 0 0 0-7.4 0L12 6.3l-1.4-1.4a5.2 5.2 0 0 0-7.4 7.3L12 21l8.8-8.8a5.2 5.2 0 0 0 0-7.3Z",
  bag: "M4.5 7.8h15l1 13H3.5l1-13ZM8.5 8V5.8a3.5 3.5 0 0 1 7 0V8",
  menu: "M3 7h18M3 16h18",
  close: "M5 5l14 14M19 5 5 19",
  trash: "M4 6h16m-10 0V3.5h4V6M6 6l1 14h10l1-14m-8 3.5v7m4-7v7",
};
export function Icon({
  name,
  filled = false,
}: {
  name: keyof typeof paths;
  filled?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
