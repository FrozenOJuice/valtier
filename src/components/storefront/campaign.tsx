import Link from "next/link";
import { getImageProps } from "next/image";
import { collectionImage } from "@/data/media";
import { imageProps } from "./media-image";

export function Campaign() {
  const desktop = getImageProps({
    ...imageProps(collectionImage("contour", "hero-desktop"), "55vw"),
    loading: "eager",
    fetchPriority: "high",
  }).props;
  const mobile = getImageProps(
    imageProps(collectionImage("contour", "hero-mobile"), "100vw"),
  ).props;
  return (
    <section className="campaign" aria-labelledby="campaign-title">
      <link
        rel="preload"
        as="image"
        media="(max-width:42rem)"
        imageSrcSet={mobile.srcSet}
        imageSizes={mobile.sizes}
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        media="(width > 42rem)"
        imageSrcSet={desktop.srcSet}
        imageSizes={desktop.sizes}
        fetchPriority="high"
      />
      <div className="campaign-copy">
        <p className="shop-kicker">
          <span />
          The Contour collection
        </p>
        <h1 id="campaign-title">
          The shape <br />
          of <em>time.</em>
        </h1>
        <p className="campaign-intro">
          Brushed steel, a textured dial and the quiet rhythm of an automatic movement.
        </p>
        <Link className="button button-solid campaign-cta" href="/collections/contour">
          Discover Contour
        </Link>
      </div>
      <picture
        className="campaign-image"
        style={{ "--mobile-focus": mobile.style?.objectPosition } as React.CSSProperties}
      >
        <source
          media="(max-width: 42rem)"
          sizes="100vw"
          srcSet={mobile.srcSet}
          width={mobile.width}
          height={mobile.height}
        />
        {/* Next generates both optimized source sets so the browser downloads one crop. */}
        <img {...desktop} alt={desktop.alt} />
      </picture>
    </section>
  );
}
