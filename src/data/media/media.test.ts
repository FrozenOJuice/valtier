import { describe, expect, it } from "vitest";
import { readFile } from "node:fs/promises";
import sharp from "sharp";
import manifest from "../../../docs/contour-asset-manifest.json";
import { collectionImage, contourFinishes } from "./index";

describe("collection media", () => {
  it("resolves every registered role to the supplied image and its native geometry", async () => {
    for (const row of manifest) {
      if (!row.path.startsWith("public/")) {
        expect(() => collectionImage("contour", row.id)).toThrow("Missing media");
        expect((await readFile(row.path)).length).toBe(row.bytes);
        continue;
      }
      const asset = collectionImage("contour", row.id);
      const bytes = await readFile(row.path);
      const { width, height } = await sharp(bytes).metadata();
      expect([asset.width, asset.height, bytes.length]).toEqual([width, height, row.bytes]);
      expect(asset.alt.trim().length).toBeGreaterThan(0);
      expect([asset.focalPoint.x, asset.focalPoint.y].every((v) => v >= 0 && v <= 1)).toBe(
        true,
      );
    }
  });
  it("provides a front, angled and macro view for every dial", () => {
    for (const finish of contourFinishes) {
      expect(new Set(Object.values(finish.views).map((v) => v.src)).size).toBe(3);
    }
  });
});
