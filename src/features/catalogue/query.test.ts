import { describe, expect, it } from "vitest";
import { activeCatalogueProducts } from "../../data/catalogue";
import { discover, readQuery } from "./query";

describe("catalogue discovery", () => {
  function find(search: string) {
    return discover(
      activeCatalogueProducts,
      readQuery(new URLSearchParams(search), activeCatalogueProducts),
    ).map((p) => p.dialId);
  }
  it("combines selected finishes with search and sort", () => {
    expect(find("dial=azure&dial=ivory&q=automatic&sort=name-asc")).toEqual([
      "azure",
      "ivory",
    ]);
    expect(find("dial=azure&dial=ivory&q=BLUE+bloom")).toEqual(["azure"]);
    expect(find("dial=ivory&q=forest")).toEqual([]);
  });
  it("ignores unknown or duplicated dial values and unsupported orders", () => {
    expect(find("sort=constructor&dial=bad")).toEqual(
      activeCatalogueProducts.map((p) => p.dialId),
    );
    expect(find("dial=ivory&dial=ivory")).toEqual(["ivory"]);
  });
  it("orders by product name without mutating collection order", () => {
    expect(find("sort=name-desc")).toEqual([
      "verdant",
      "rose",
      "ivory",
      "azure",
      "aureline",
      "amaranth",
      "obsidian",
      "nocturne",
      "cobalt",
      "aurum",
      "argent",
    ]);
    expect(find("")).toEqual([
      "ivory",
      "azure",
      "verdant",
      "aureline",
      "rose",
      "amaranth",
      "argent",
      "obsidian",
      "cobalt",
      "aurum",
      "nocturne",
    ]);
  });
});
