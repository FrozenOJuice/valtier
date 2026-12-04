import { maximumQuantity } from "@/features/commerce/selection";

export function QuantityControl({
  name,
  value,
  onAdjust,
}: {
  name: string;
  value: number;
  onAdjust: (delta: 1 | -1) => void;
}) {
  return (
    <div className="quantity-control" role="group" aria-label={name + " quantity"}>
      <button
        type="button"
        aria-label={"Decrease " + name + " quantity"}
        disabled={value <= 1}
        onClick={() => onAdjust(-1)}
      >
        −
      </button>
      <span role="status" aria-atomic="true">
        <span className="sr-only">{name} quantity: </span>
        {value}
      </span>
      <button
        type="button"
        aria-label={"Increase " + name + " quantity"}
        disabled={value >= maximumQuantity}
        onClick={() => onAdjust(1)}
      >
        +
      </button>
    </div>
  );
}
