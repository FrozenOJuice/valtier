"use client";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { BagIndicator, WishlistIndicator } from "@/components/storefront/bag-indicator";
import { QuantityControl } from "@/components/ui/quantity-control";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { Dropdown } from "@/components/ui/dropdown";
import { SearchField } from "@/components/ui/search-field";
import { bloom, bloomPrice } from "@/data/bloom";
import { useSelection } from "@/features/collection/selection";

const schema = z.object({
  email: z.string().trim().pipe(z.email("Enter a valid email address.")),
});
export function ComponentsDemo() {
  const [quantity, setQuantity] = useState(1);
  const [bagFeedback, setBagFeedback] = useState(0);
  const [sampleSaved, setSampleSaved] = useState(false);
  const [sort, setSort] = useState("featured");
  const [search, setSearch] = useState("Azure");
  const dialog = useRef<HTMLDialogElement>(null);
  const selected = useSelection((state) => state.selected);
  const variant = bloom.variants.find((item) => item.id === selected)!;
  const reduceMotion = useReducedMotion();
  const [valid, setValid] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });
  return (
    <div className="specimen-grid">
      <article className="specimen">
        <div className="eyebrow">Actions &amp; overlays</div>
        <h3>Product details</h3>
        <p>Inspect the specifications for the selected Bloom dial.</p>
        <Button onClick={() => dialog.current?.showModal()}>Preview details</Button>
        <dialog ref={dialog} aria-labelledby="details-title">
          <div className="eyebrow">Bloom collection</div>
          <h3 id="details-title">
            Bloom <em>{variant.name}</em>
          </h3>
          <p className="price">
            {bloom.currency} {bloomPrice}
          </p>
          <dl className="spec-list">
            {Object.entries(bloom.specifications).map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <Button appearance="outline" onClick={() => dialog.current?.close()}>
            Close details
          </Button>
        </dialog>
      </article>
      <article className="specimen">
        <div className="eyebrow">Fields &amp; feedback</div>
        <h3>Email field</h3>
        <form
          noValidate
          onSubmit={handleSubmit(
            () => setValid(true),
            () => setValid(false),
          )}
          onChange={() => setValid(false)}
        >
          <TextField
            id="sample-email"
            label="Email address"
            type="email"
            autoComplete="off"
            placeholder="name@example.com"
            error={errors.email?.message}
            {...register("email")}
          />
          <div className="form-action">
            <Button type="submit" appearance="outline">
              Validate email
            </Button>
            <span role="status">
              {valid && (
                <motion.span
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.14 }}
                >
                  Valid email format.
                </motion.span>
              )}
            </span>
          </div>
        </form>
        <div className="field">
          <label htmlFor="sample-search">Search timepieces</label>
          <SearchField
            id="sample-search"
            autoComplete="off"
            value={search}
            onChange={setSearch}
          />
        </div>
        <div className="field">
          <label htmlFor="sample-sort">Sort by</label>
          <Dropdown
            id="sample-sort"
            label="Sort by"
            value={sort}
            onChange={setSort}
            options={[
              { value: "featured", label: "Collection order" },
              { value: "name", label: "Name, A–Z" },
            ]}
          />
        </div>
      </article>
      <article className="specimen">
        <div className="eyebrow">Shopping bag</div>
        <h3>Quantity control</h3>
        <QuantityControl
          name="Sample watch"
          value={quantity}
          onAdjust={(delta) => {
            setQuantity((current) => current + delta);
            if (delta > 0) setBagFeedback((current) => current + 1);
          }}
        />
        <BagIndicator count={quantity} feedback={bagFeedback} />
        <Button
          appearance="outline"
          aria-label="Save sample watch"
          aria-pressed={sampleSaved}
          onClick={() => setSampleSaved((saved) => !saved)}
        >
          <WishlistIndicator saved={sampleSaved} celebrate />
        </Button>
      </article>
    </div>
  );
}
