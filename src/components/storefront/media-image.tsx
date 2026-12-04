import Image, { type ImageProps } from "next/image";
import type { ComponentProps, CSSProperties } from "react";
import type { MediaImage } from "@/data/media";
export function imageProps(
  { src, width, height, alt, focalPoint }: MediaImage,
  sizes: string,
) {
  return {
    src,
    width,
    height,
    alt,
    sizes,
    style: { objectPosition: `${focalPoint.x * 100}% ${focalPoint.y * 100}%` },
  };
}
export function AssetImage({
  asset,
  sizes,
  decorative = false,
  ...options
}: {
  asset: MediaImage;
  sizes: string;
  decorative?: boolean;
} & Pick<
  ImageProps,
  "loading" | "preload" | "fetchPriority" | "onLoad" | "draggable" | "quality"
>) {
  const photo = (
    <Image {...imageProps(asset, sizes)} {...options} alt={decorative ? "" : asset.alt} />
  );
  if (!asset.dialTreatment && !asset.neutralCaseMask) return photo;
  return (
    <span className="dial-study-photo">
      {photo}
      {asset.neutralCaseMask && (
        <span
          aria-hidden="true"
          className="photo-neutral-case"
          style={{ maskImage: asset.neutralCaseMask, clipPath: asset.outline }}
        />
      )}
      {asset.dialTreatment && (
        <span
          aria-hidden="true"
          className="dial-study-tint"
          style={
            {
              "--dial-mask": asset.dialTreatment.mask,
              "--dial-tone": asset.dialTreatment.colour,
            } as CSSProperties
          }
        />
      )}
    </span>
  );
}

export function WatchPhoto({
  asset,
  decorative = true,
  ...options
}: ComponentProps<typeof AssetImage>) {
  return (
    <span
      className="watch-thumb watch-photo"
      style={
        {
          "--watch-outline": asset.outline,
          "--watch-ratio": asset.width / asset.height,
        } as CSSProperties
      }
    >
      <AssetImage asset={asset} decorative={decorative} {...options} />
    </span>
  );
}
