import type { ComponentPropsWithoutRef } from "react";
type Props = ComponentPropsWithoutRef<"button"> & { appearance?: "solid" | "outline" };
export function Button({
  appearance = "solid",
  className = "",
  type = "button",
  ...props
}: Props) {
  return (
    <button {...props} type={type} className={`button button-${appearance} ${className}`} />
  );
}
