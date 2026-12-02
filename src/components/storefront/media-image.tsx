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
export function AssetImage({ asset, sizes }: { asset: MediaImage; sizes: string }) {
  return <Image {...imageProps(asset, sizes)} alt={asset.alt} />;
}
