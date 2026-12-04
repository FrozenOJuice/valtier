"use client";

import { useRef, type RefObject } from "react";
import { Icon } from "@/components/storefront/icon";
import "./search-field.css";

export function SearchField({
  id,
  value,
  onChange,
  onBlur,
  placeholder,
  autoComplete,
  inputRef,
  showIcon,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  autoComplete?: "on" | "off";
  inputRef?: RefObject<HTMLInputElement | null>;
  showIcon?: boolean;
}) {
  const localInput = useRef<HTMLInputElement>(null);
  const input = inputRef ?? localInput;
  return (
    <div className="search-field">
      {showIcon && <Icon name="search" />}
      <input
        ref={input}
        id={id}
        type="search"
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
        onBlur={onBlur}
      />
      {value && (
        <button
          className="search-clear"
          type="button"
          aria-label="Clear search"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            input.current?.focus();
            onChange("");
          }}
        >
          <Icon name="close" />
        </button>
      )}
    </div>
  );
}
