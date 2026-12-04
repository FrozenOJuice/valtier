"use client";
import Link from "next/link";
import { productPath } from "@/features/catalogue/routes";
import { bloom, bloomPrice } from "@/data/bloom";
import { useSelection } from "@/features/collection/selection";
export function CollectionDemo() {
  const selected = useSelection((state) => state.selected);
  const select = useSelection((state) => state.select);
  const variant = bloom.variants.find((item) => item.id === selected)!;
  return (
    <div className="collection-demo">
      <div>
        <div className="eyebrow">Dial selection</div>
        <h3>
          Bloom <em>{variant.name}</em>
        </h3>
        <p>39 mm · Stainless steel · Automatic</p>
        <p className="price">
          {bloom.currency} {bloomPrice}
        </p>
        <Link className="button button-outline" href={productPath("bloom-" + variant.id)}>
          View Bloom {variant.name} <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <fieldset>
        <legend>Dial colour</legend>
        <div className="variant-options">
          {bloom.variants.map((option) => (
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
