import Image from "next/image";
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
}: {
  asset: MediaImage;
  sizes: string;
  decorative?: boolean;
}) {
  return <Image {...imageProps(asset, sizes)} alt={decorative ? "" : asset.alt} />;
}
