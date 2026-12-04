"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type Ref } from "react";
import "./dropdown.css";

type Option = { value: string; label: string };

type Props = {
  id?: string;
  label: string;
  value: string;
  options: readonly Option[];
  onChange: (value: string) => void;
  onBlur?: () => void;
  triggerRef?: Ref<HTMLButtonElement>;
  placeholder?: string;
  invalid?: boolean;
  describedBy?: string;
  required?: boolean;
  autofill?: { name: string; autoComplete: string };
};

export function Dropdown({
  id,
  label,
  value,
  options,
  onChange,
  onBlur,
  triggerRef,
  placeholder = "Select an option",
  invalid,
  describedBy,
  required,
  autofill,
}: Props) {
  const generatedId = useId();
  const listId = generatedId + "-options";
  const selected = options.findIndex((option) => option.value === value);
  const [popup, setPopup] = useState<{ above: boolean; room: number } | null>(null);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", time: 0 });

  function open(at = Math.max(selected, 0)) {
    const box = root.current?.getBoundingClientRect();
    if (!box) return;
    const below = window.innerHeight - box.bottom;
    const above = below < Math.min(240, options.length * 44 + 8) && box.top > below;
    setPopup({ above, room: Math.max(44, (above ? box.top : below) - 10) });
    setActive(at);
  }

  function close() {
    setPopup(null);
    typed.current.text = "";
  }

  function select(index: number) {
    const option = options[index];
    if (option) onChange(option.value);
    close();
  }

  useEffect(() => {
    if (!popup) return;
    function dismissOutside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) close();
    }
    document.addEventListener("pointerdown", dismissOutside);
    return () => document.removeEventListener("pointerdown", dismissOutside);
  }, [popup]);

  useEffect(() => {
    const container = list.current;
    const option = container?.children.item(active);
    if (!(option instanceof HTMLElement) || !container) return;
    const top = option.offsetTop;
    const bottom = top + option.offsetHeight;
    if (top < container.scrollTop) container.scrollTop = top;
    else if (bottom > container.scrollTop + container.clientHeight)
      container.scrollTop = bottom - container.clientHeight;
  }, [active, popup]);

  function handleKey(event: KeyboardEvent<HTMLButtonElement>) {
    const { key } = event;
    if (key === "Escape" && popup) {
      event.preventDefault();
      event.stopPropagation();
      close();
      return;
    }
    if (popup && (key === "Enter" || key === " " || key === "Tab")) {
      if (key !== "Tab") event.preventDefault();
      select(active);
      return;
    }
    if (key === "ArrowDown" || key === "ArrowUp" || key === "Home" || key === "End") {
      event.preventDefault();
      const last = options.length - 1;
      const start = Math.max(0, selected);
      const next =
        key === "Home"
          ? 0
          : key === "End"
            ? last
            : popup
              ? Math.max(0, Math.min(last, active + (key === "ArrowDown" ? 1 : -1)))
              : start;
      if (popup) setActive(next);
      else open(next);
      return;
    }
    if (key.length !== 1 || key === " " || event.ctrlKey || event.metaKey || event.altKey)
      return;
    event.preventDefault();
    const now = Date.now();
    const character = key.toLowerCase();
    const previous = now - typed.current.time < 750 ? typed.current.text : "";
    const text = previous === character ? character : previous + character;
    typed.current = { text, time: now };
    const start = popup ? active : selected;
    const first = text.length > 1 ? 0 : 1;
    for (let offset = first; offset < options.length + first; offset++) {
      const index = (Math.max(0, start) + offset) % options.length;
      if (!options[index]!.label.toLowerCase().startsWith(text)) continue;
      if (popup) setActive(index);
      else open(index);
      break;
    }
  }

  return (
    <div ref={root} className="dropdown" data-above={popup?.above || undefined}>
      <button
        id={id}
        ref={triggerRef}
        type="button"
        className="dropdown-trigger"
        role="combobox"
        aria-label={label}
        aria-expanded={!!popup}
        aria-controls={listId}
        aria-activedescendant={popup ? listId + "-" + active : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        aria-required={required || undefined}
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          if (popup) close();
          else open();
        }}
        onKeyDown={handleKey}
        onBlur={() => {
          close();
          onBlur?.();
        }}
      >
        <span>{options[selected]?.label ?? placeholder}</span>
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <path d="m3 5 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </button>
      {autofill && (
        <select
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          name={autofill.name}
          autoComplete={autofill.autoComplete}
          value={value}
          onChange={(event) => onChange(event.currentTarget.value)}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
      <ul
        id={listId}
        ref={list}
        hidden={!popup}
        className="dropdown-options"
        role="listbox"
        aria-label={label}
        style={popup ? { maxHeight: `min(17rem, ${popup.room}px)` } : undefined}
      >
        {popup &&
          options.map((option, index) => (
            <li
              key={option.value}
              id={listId + "-" + index}
              role="option"
              aria-selected={option.value === value}
              data-active={index === active || undefined}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => select(index)}
            >
              <span>{option.label}</span>
              {option.value === value && <span aria-hidden="true">✓</span>}
            </li>
          ))}
      </ul>
    </div>
  );
}
