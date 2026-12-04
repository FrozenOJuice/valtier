"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type Ref } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { TextField } from "@/components/ui/text-field";
import { Dropdown } from "@/components/ui/dropdown";
import type { BagItem } from "@/features/commerce/selection";
import { bagLines, cad, deliveryMethods, totals } from "@/features/commerce/bag";
import {
  checkoutSchema,
  demoContactDetails,
  initialFields,
  issueReceipt,
  provinces,
  steps,
  type CheckoutFields,
} from "@/features/commerce/checkout";
import { useBag, useShopUi } from "@/features/storefront/state";
import { OrderSummary } from "./summary";
import { EmptySelection } from "./collection";

const provinceChoices = Object.entries(provinces).map(([value, label]) => ({ value, label }));
const checkoutFields = Object.keys(initialFields) as (keyof CheckoutFields)[];

function stepUrl(index: number) {
  return index === 0 ? "/checkout" : "/checkout?step=" + steps[index]!.toLowerCase();
}

function CheckoutHeader({
  step,
  headingRef,
}: {
  step?: number;
  headingRef?: Ref<HTMLHeadingElement>;
}) {
  return (
    <header className="checkout-masthead">
      <div>
        <h1 className="checkout-title" ref={headingRef} tabIndex={-1}>
          {step === 1 ? "Review your order" : "Guest checkout"}
        </h1>
        {step !== undefined && (
          <p className="checkout-intro">
            {step === 1
              ? "Check your details before placing the demo order."
              : "Use fictional contact and shipping details for this demo order."}
          </p>
        )}
      </div>
      <div className="checkout-navigation">
        <Link className="button button-outline checkout-bag-link" href="/bag">
          Back to bag
        </Link>
        {step !== undefined && (
          <ol className="checkout-progress" aria-label="Checkout progress">
            {steps.map((label, index) => (
              <li key={label} aria-current={step === index ? "step" : undefined}>
                <span className="checkout-step-number" aria-hidden="true">
                  {index + 1}
                </span>
                {label}
              </li>
            ))}
          </ol>
        )}
      </div>
    </header>
  );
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
  const [demoFilled, setDemoFilled] = useState(false);
  const {
    register,
    control,
    getFieldState,
    getValues,
    setFocus,
    trigger,
    reset,
    formState: { errors },
  } = useForm<CheckoutFields>({
    defaultValues: initialFields,
    resolver: zodResolver(checkoutSchema),
  });
  const method = useWatch({ control, name: "delivery" });
  const reviewing = index === 1;
  const values = getValues();
  const delivery = deliveryMethods[method];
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
    if (index === 0) {
      if (await trigger()) {
        setFurthest((previous) => Math.max(previous, index + 1));
        go(index + 1);
      } else {
        const firstInvalid = checkoutFields.find((field) => getFieldState(field).invalid);
        if (firstInvalid) setFocus(firstInvalid);
      }
      return;
    }
    locked.current = true;
    setPlacing(true);
    const result = checkoutSchema.safeParse(getValues());
    if (!result.success) {
      locked.current = false;
      setPlacing(false);
      go(0);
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
    type = "text",
  ) => (
    <TextField
      id={"checkout-" + key}
      label={label}
      type={type}
      autoComplete="off"
      required={key !== "apartment"}
      error={errors[key]?.message}
      {...register(key)}
    />
  );
  return (
    <>
      <CheckoutHeader step={index} headingRef={heading} />
      <div className="transaction-columns checkout-columns">
        <form
          noValidate
          autoComplete="off"
          id="guest-checkout"
          className="checkout-form"
          onSubmit={advance}
          onChange={() => {
            setFurthest(index);
            setDemoFilled(false);
          }}
        >
          {!reviewing && (
            <section className="checkout-section" aria-labelledby="checkout-contact-heading">
              <div className="checkout-contact-heading">
                <h2 id="checkout-contact-heading">Contact information</h2>
                <button
                  className="button button-outline"
                  type="button"
                  onClick={() => {
                    reset({ ...getValues(), ...demoContactDetails });
                    setFurthest(0);
                    setDemoFilled(true);
                  }}
                >
                  Fill demo details
                </button>
              </div>
              <p role="status" className="sr-only">
                {demoFilled ? "Fictional contact and shipping details filled in." : ""}
              </p>
              <div className="checkout-fields field-pair">
                {input("name", "Full name")}
                {input("email", "Email address", "email")}
              </div>
            </section>
          )}
          {!reviewing && (
            <section className="checkout-section" aria-labelledby="checkout-shipping-heading">
              <h2 id="checkout-shipping-heading">Shipping address</h2>
              <div className="checkout-fields">
                {input("address", "Street address")}
                {input("apartment", "Apartment or suite (optional)")}
                <div className="field-pair">
                  {input("city", "City")}
                  <div className="field">
                    <label htmlFor="province">Province or territory</label>
                    <Controller
                      name="province"
                      control={control}
                      render={({ field }) => (
                        <Dropdown
                          id="province"
                          label="Province or territory"
                          placeholder="Select province or territory"
                          value={field.value}
                          options={provinceChoices}
                          invalid={!!errors.province}
                          describedBy={errors.province ? "province-error" : undefined}
                          required
                          triggerRef={field.ref}
                          onBlur={field.onBlur}
                          onChange={(value) => {
                            field.onChange(value);
                            setFurthest(index);
                          }}
                        />
                      )}
                    />
                    {errors.province && (
                      <span className="error" id="province-error" role="alert">
                        {errors.province.message}
                      </span>
                    )}
                  </div>
                </div>
                <div className="field-pair">
                  {input("postal", "Postal code")}
                  <div className="field">
                    <label htmlFor="country">Country</label>
                    <input
                      id="country"
                      value="Canada"
                      readOnly
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>
                </div>
              </div>
            </section>
          )}
          {!reviewing && (
            <>
              <fieldset className="checkout-section delivery-options">
                <legend>Delivery method</legend>
                <div className="delivery-choices">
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
                </div>
              </fieldset>
              <section
                className="checkout-section payment-choice"
                aria-labelledby="checkout-payment-heading"
              >
                <h2 id="checkout-payment-heading">Simulated payment</h2>
                <label className="checkout-choice">
                  <input
                    type="checkbox"
                    aria-invalid={!!errors.payment}
                    aria-describedby={errors.payment ? "payment-error" : undefined}
                    {...register("payment")}
                  />
                  <span>
                    <strong>Use demo payment</strong>
                    <small>No payment credentials are required.</small>
                  </span>
                </label>
                {errors.payment && (
                  <p className="error" id="payment-error" role="alert">
                    {errors.payment.message}
                  </p>
                )}
              </section>
            </>
          )}
          {reviewing && (
            <section className="checkout-review" aria-labelledby="checkout-review-heading">
              <div className="checkout-review-header">
                <h2 id="checkout-review-heading">Order details</h2>
                <button className="button button-outline" type="button" onClick={() => go(0)}>
                  Edit details
                </button>
              </div>
              <dl className="review-details">
                <div className="review-address-block">
                  <dt>Contact</dt>
                  <dd>
                    {values.name}
                    <br />
                    {values.email}
                  </dd>
                </div>
                <div className="review-address-block">
                  <dt>Shipping address</dt>
                  <dd>
                    {values.address}
                    {values.apartment && ", " + values.apartment}
                    <br />
                    {values.city}, {provinces[values.province as keyof typeof provinces]}{" "}
                    {values.postal.toUpperCase()}
                    <br />
                    Canada
                  </dd>
                </div>
                <div>
                  <dt>Delivery</dt>
                  <dd>
                    {delivery.name}
                    <br />
                    <span>{delivery.timing} (simulated)</span>
                  </dd>
                </div>
                <div>
                  <dt>Payment</dt>
                  <dd>
                    Valtier demo payment
                    <br />
                    <span>No charge will be made.</span>
                  </dd>
                </div>
              </dl>
            </section>
          )}
        </form>
        <OrderSummary lines={lines} method={method} showItems>
          {issue && (
            <p role="alert" className="checkout-order-error">
              {issue}
            </p>
          )}
          <button
            className="button button-solid"
            disabled={placing}
            type="submit"
            form="guest-checkout"
          >
            {placing
              ? "Placing demo order…"
              : reviewing
                ? "Place demo order"
                : "Continue to review"}
          </button>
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
      {ready && items.length ? (
        <GuestForm items={items} />
      ) : (
        <>
          <CheckoutHeader />
          {ready ? (
            <EmptySelection title="Your bag is empty.">
              Add a timepiece to begin a simulated order.
            </EmptySelection>
          ) : (
            <p role="status">Loading checkout…</p>
          )}
        </>
      )}
    </main>
  );
}
