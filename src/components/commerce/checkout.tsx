"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { TextField } from "@/components/ui/text-field";
import { bagLines, cad, deliveryMethods, totals, type BagItem } from "@/features/commerce/bag";
import {
  checkoutSchema,
  initialFields,
  issueReceipt,
  provinces,
  stepFields,
  steps,
  type CheckoutFields,
} from "@/features/commerce/checkout";
import { useBag, useShopUi } from "@/features/storefront/state";
import { OrderSummary } from "./summary";
import { EmptySelection } from "./collection";

function stepUrl(index: number) {
  return index === 0 ? "/checkout" : "/checkout?step=" + steps[index]!.toLowerCase();
}

function GuestForm({ items }: { items: BagItem[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const requested = params.get("step");
  const [furthest, setFurthest] = useState(0);
  const index = Math.min(
    furthest,
    Math.max(
      0,
      steps.findIndex((step) => step.toLowerCase() === requested),
    ),
  );
  const heading = useRef<HTMLHeadingElement>(null);
  const locked = useRef(false);
  const [placing, setPlacing] = useState(false);
  const [issue, setIssue] = useState("");
  const {
    register,
    control,
    getValues,
    trigger,
    reset,
    formState: { errors },
  } = useForm<CheckoutFields>({
    defaultValues: initialFields,
    resolver: zodResolver(checkoutSchema),
  });
  const method = useWatch({ control, name: "delivery" });
  const values = getValues();
  const lines = bagLines(items);
  const amounts = totals(lines, method);
  const orderSnapshot = JSON.stringify(items);
  useEffect(() => {
    if (requested && requested !== steps[index]!.toLowerCase())
      window.history.replaceState(null, "", stepUrl(index));
    heading.current?.focus({ preventScroll: true });
  }, [index, requested]);
  function go(next: number) {
    setIssue("");
    window.history.pushState(null, "", stepUrl(next));
    document.getElementById("main-content")?.scrollIntoView({ block: "start" });
  }
  async function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current) return;
    if (index < 4) {
      if (await trigger(stepFields[index], { shouldFocus: true })) {
        setFurthest((previous) => Math.max(previous, index + 1));
        go(index + 1);
      }
      return;
    }
    locked.current = true;
    setPlacing(true);
    const result = checkoutSchema.safeParse(getValues());
    if (!result.success) {
      locked.current = false;
      setPlacing(false);
      const field = result.error.issues[0]?.path[0];
      go(
        Math.max(
          0,
          stepFields.findIndex((fields) => fields.some((key) => key === field)),
        ),
      );
      return;
    }
    async function place() {
      if (useBag.persist?.hasHydrated()) await useBag.persist.rehydrate();
      const current = useBag.getState().items;
      if (!current.length || JSON.stringify(current) !== orderSnapshot) {
        locked.current = false;
        setPlacing(false);
        setIssue("Your bag changed. Review the updated order before placing it.");
        return;
      }
      issueReceipt(amounts.count, amounts.total, method);
      reset(initialFields);
      useBag.getState().clear();
      router.replace("/checkout/confirmation");
    }
    if (navigator.locks) await navigator.locks.request("valtier-place-demo-order", place);
    else await place();
  }
  const input = (
    key: "name" | "email" | "address" | "apartment" | "city" | "postal",
    label: string,
    autoComplete: string,
    type = "text",
  ) => (
    <TextField
      id={"checkout-" + key}
      label={label}
      type={type}
      autoComplete={autoComplete}
      required={key !== "apartment"}
      error={errors[key]?.message}
      {...register(key)}
    />
  );
  return (
    <>
      <div className="transaction-title">
        <h1>Guest checkout</h1>
      </div>
      <p className="checkout-intro">
        Simulated order · Use fictional contact and shipping details.
      </p>
      <ol className="checkout-progress" aria-label="Checkout progress">
        {steps.map((step, i) => (
          <li key={step} aria-current={index === i ? "step" : undefined}>
            {i < index ? (
              <button onClick={() => go(i)}>
                <span>{i + 1}</span>
                {step}
              </button>
            ) : (
              <span>
                <span>{i + 1}</span>
                {step}
              </span>
            )}
          </li>
        ))}
      </ol>
      <div className="transaction-columns checkout-columns">
        <form
          noValidate
          id="guest-checkout"
          className="checkout-form"
          onSubmit={advance}
          onChange={() => setFurthest(index)}
        >
          <h2 ref={heading} tabIndex={-1}>
            {
              [
                "Contact information",
                "Shipping address",
                "Delivery method",
                "Simulated payment",
                "Review your order",
              ][index]
            }
          </h2>
          {index === 0 && (
            <div className="checkout-fields">
              {input("name", "Full name", "name")}
              {input("email", "Email address", "email", "email")}
            </div>
          )}
          {index === 1 && (
            <div className="checkout-fields">
              {input("address", "Street address", "shipping address-line1")}
              {input("apartment", "Apartment or suite (optional)", "shipping address-line2")}
              <div className="field-pair">
                {input("city", "City", "shipping address-level2")}
                <div className="field">
                  <label htmlFor="province">Province or territory</label>
                  <select
                    id="province"
                    autoComplete="shipping address-level1"
                    required
                    aria-invalid={!!errors.province}
                    aria-describedby={errors.province ? "province-error" : undefined}
                    {...register("province")}
                  >
                    <option value="">Select province</option>
                    {Object.entries(provinces).map(([code, label]) => (
                      <option key={code} value={code}>
                        {label}
                      </option>
                    ))}
                  </select>
                  {errors.province && (
                    <span className="error" id="province-error" role="alert">
                      {errors.province.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="field-pair">
                {input("postal", "Postal code", "shipping postal-code")}
                <div className="field">
                  <label htmlFor="country">Country</label>
                  <input
                    id="country"
                    value="Canada"
                    readOnly
                    autoComplete="shipping country-name"
                  />
                </div>
              </div>
            </div>
          )}
          {index === 2 && (
            <fieldset className="delivery-options">
              <legend className="sr-only">Choose a simulated delivery method</legend>
              {Object.entries(deliveryMethods).map(([id, option]) => (
                <label className="checkout-choice" key={id}>
                  <input type="radio" value={id} {...register("delivery")} />
                  <span>
                    <strong>{option.name}</strong>
                    <small>{option.timing}</small>
                  </span>
                  <b>{option.cents ? cad(option.cents) : "Included"}</b>
                </label>
              ))}
            </fieldset>
          )}
          {index === 3 && (
            <div className="payment-choice">
              <p>
                Use the Valtier demo payment method. No payment credentials are required and no
                charge will be made.
              </p>
              <label className="checkout-choice">
                <input
                  type="checkbox"
                  aria-invalid={!!errors.payment}
                  aria-describedby={errors.payment ? "payment-error" : undefined}
                  {...register("payment")}
                />
                <span>
                  <strong>Use demo payment</strong>
                  <small>Portfolio simulation</small>
                </span>
              </label>
              {errors.payment && (
                <p className="error" id="payment-error" role="alert">
                  {errors.payment.message}
                </p>
              )}
            </div>
          )}
          {index === 4 && (
            <dl className="review-details">
              {[
                [
                  "Contact",
                  <>
                    {values.name}
                    <br />
                    {values.email}
                  </>,
                ],
                [
                  "Shipping address",
                  <>
                    {values.address}
                    {values.apartment && ", " + values.apartment}
                    <br />
                    {values.city}, {values.province} {values.postal.toUpperCase()}
                    <br />
                    Canada
                  </>,
                ],
                ["Delivery", deliveryMethods[method].name],
                ["Payment", "Valtier demo payment"],
              ].map(([label, detail], i) => (
                <div key={String(label)}>
                  <dt>{label}</dt>
                  <dd>{detail}</dd>
                  <dd>
                    <button
                      type="button"
                      className="text-action"
                      onClick={() => go(i)}
                      aria-label={"Edit " + label}
                    >
                      Edit
                    </button>
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {issue && (
            <p role="alert" className="error">
              {issue}
            </p>
          )}
          <div className="checkout-actions">
            {index > 0 && (
              <button type="button" className="text-action" onClick={() => go(index - 1)}>
                Back
              </button>
            )}
            {index < 4 && (
              <button className="button button-solid" type="submit">
                Continue to {steps[index + 1]!.toLowerCase()}
              </button>
            )}
          </div>
        </form>
        <OrderSummary lines={lines} method={method} showItems>
          {index === 4 && (
            <button
              className="button button-solid"
              disabled={placing}
              type="submit"
              form="guest-checkout"
            >
              Place demo order <span aria-hidden="true">→</span>
            </button>
          )}
        </OrderSummary>
      </div>
    </>
  );
}
export function Checkout() {
  const ready = useShopUi((s) => s.ready);
  const items = useBag((s) => s.items);
  return (
    <main id="main-content" tabIndex={-1} className="transaction-frame checkout-page">
      <Link className="transaction-back" href="/bag">
        ← Shopping bag
      </Link>
      {!ready ? (
        <p>Loading checkout…</p>
      ) : items.length ? (
        <GuestForm items={items} />
      ) : (
        <>
          <div className="transaction-title">
            <h1>Guest checkout</h1>
          </div>
          <EmptySelection title="Your bag is empty.">
            Add a timepiece to begin a simulated order.
          </EmptySelection>
        </>
      )}
    </main>
  );
}
