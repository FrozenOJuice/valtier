import type { ComponentPropsWithRef } from "react";
type Props = ComponentPropsWithRef<"input"> & { id: string; label: string; error?: string };
export function TextField({ label, id, error, ...props }: Props) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        {...props}
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : props["aria-describedby"]}
      />
      {error && (
        <span id={`${id}-error`} className="error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
