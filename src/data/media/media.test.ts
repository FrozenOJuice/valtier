import { describe, expect, it } from "vitest";
import { readFile } from "node:fs/promises";
import sharp from "sharp";
import manifest from "../../../docs/bloom-asset-manifest.json";
import { collectionImage, bloomFinishes } from "./index";
import { aperturePhoto, editions } from "../aperture";

describe("collection media", () => {
  it("resolves every registered role to the supplied image and its native geometry", async () => {
    for (const row of manifest) {
      if (!row.path.startsWith("public/")) {
        expect(() => collectionImage("bloom", row.id)).toThrow("Missing media");
        expect((await readFile(row.path)).length).toBe(row.bytes);
        continue;
      }
      const asset = collectionImage("bloom", row.id);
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
    for (const finish of bloomFinishes) {
      expect(new Set(Object.values(finish.views).map((v) => v.src)).size).toBe(3);
    }
  });

  it("uses correctly sized transparent photographs in the refreshed product views", async () => {
    const photos = new Map(
      bloomFinishes
        .filter((finish) => !finish.views.Angle.outline)
        .map((finish) => {
          const image = finish.views.Angle;
          return [image.src, image];
        }),
    );
    for (const edition of editions) {
      for (const view of ["front", "angle"] as const) {
        const image = aperturePhoto(edition.id, view);
        photos.set(image.src, image);
      }
    }
    const caseback = aperturePhoto("nocturne", "caseback");
    photos.set(caseback.src, caseback);
    for (const asset of photos.values()) {
      const image = sharp("public" + asset.src);
      const { width, height } = await image.metadata();
      expect([width, height]).toEqual([asset.width, asset.height]);
      expect((await image.stats()).isOpaque).toBe(false);
      expect(asset.outline).toBeUndefined();
    }
  });
});
