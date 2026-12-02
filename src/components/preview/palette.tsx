"use client";
import { useState } from "react";
const swatches = [
  { name: "Ivory", hex: "#F4F0E9" },
  { name: "Limestone", hex: "#D8D0C3" },
  { name: "Silver", hex: "#A6A7A5" },
  { name: "Bronze", hex: "#918477" },
  { name: "Charcoal", hex: "#292824" },
] as const;
export function Palette() {
  const [feedback, setFeedback] = useState("");
  async function copy(name: string, hex: string) {
    try {
      await navigator.clipboard.writeText(hex);
      setFeedback(`${name} copied · ${hex}`);
    } catch {
      setFeedback(`Copy manually · ${hex}`);
    }
  }
  return (
    <>
      <div className="palette">
        {swatches.map(({ name, hex }) => (
          <button type="button" key={name} className="swatch" onClick={() => copy(name, hex)}>
            <span className="sr-only">Copy </span>
            <span
              className="colour-chip"
              style={{ backgroundColor: `var(--color-${name.toLowerCase()})` }}
            >
              <span className="copy-glyph" aria-hidden="true" />
            </span>
            <span className="colour-info">
              <span className="colour-name">{name}</span>
              <span className="hex">{hex}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="palette-note">
        <span className="copy-glyph" aria-hidden="true" />
        <span role="status">{feedback || "Select a swatch to copy its hex value."}</span>
      </div>
    </>
  );
}
