"use client";
import { contour, contourPrice } from "@/data/contour";
import { useSelection } from "@/features/collection/selection";
export function CollectionDemo() {
  const selected = useSelection((state) => state.selected);
  const select = useSelection((state) => state.select);
  const variant = contour.variants.find((item) => item.id === selected)!;
  return (
    <div className="collection-demo">
      <div>
        <div className="eyebrow">Dial selection</div>
        <h3>
          Contour <em>{variant.name}</em>
        </h3>
        <p>39 mm · Stainless steel · Automatic</p>
        <p className="price">
          {contour.currency} {contourPrice}
        </p>
      </div>
      <fieldset>
        <legend>Dial colour</legend>
        <div className="variant-options">
          {contour.variants.map((option) => (
            <label key={option.id}>
              <input
                type="radio"
                name="dial"
                value={option.id}
                checked={option.id === selected}
                onChange={() => select(option.id)}
              />
              <span className="dial-sample" style={{ backgroundColor: option.colour }} />
              <span>{option.name}</span>
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
