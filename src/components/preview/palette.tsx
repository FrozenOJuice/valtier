"use client";
import { useState } from "react";
const swatches = [
  { name: "Platinum", hex: "#F2F4F8" },
  { name: "Mist", hex: "#DDE2EC" },
  { name: "Silver", hex: "#A8B2C5" },
  { name: "Cobalt", hex: "#263EC3" },
  { name: "Graphite", hex: "#141A29" },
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
            <span className="colour-chip" style={{ backgroundColor: hex }}>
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
