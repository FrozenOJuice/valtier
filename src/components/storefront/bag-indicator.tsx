import { Icon } from "./icon";

export function BagIndicator({ count, feedback = 0 }: { count: number; feedback?: number }) {
  return (
    <span className="bag-indicator" aria-hidden="true">
      <span
        key={feedback}
        className="commerce-glyph"
        data-feedback={feedback > 0 || undefined}
      >
        <Icon name="bag" />
      </span>
      {count > 0 && <span className="bag-count">{count}</span>}
    </span>
  );
}

export function WishlistIndicator({
  saved,
  celebrate,
}: {
  saved: boolean;
  celebrate?: boolean;
}) {
  return (
    <span className="commerce-glyph" data-feedback={celebrate && saved ? true : undefined}>
      <Icon name="wishlist" filled={saved} />
    </span>
  );
}
