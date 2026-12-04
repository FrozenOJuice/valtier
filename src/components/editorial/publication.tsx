import { siteOrigin } from "@/lib/site";
import Link from "next/link";
import Image from "next/image";
import { imageProps, WatchPhoto } from "@/components/storefront/media-image";
import type { MediaImage } from "@/data/media";
import { articlePath, findArticle, type Article } from "@/data/journal/articles";
import { catalogueProducts } from "@/data/catalogue";
import { productPath } from "@/features/catalogue/routes";

export function JournalPhoto({
  image,
  sizes,
  lead = false,
}: {
  image: MediaImage;
  sizes: string;
  lead?: boolean;
}) {
  return (
    <Image
      {...imageProps(image, sizes)}
      alt={image.alt}
      quality={lead ? 85 : undefined}
      loading={lead ? "eager" : "lazy"}
      fetchPriority={lead ? "high" : undefined}
    />
  );
}

export function ReadingLinks({ slugs }: { slugs: string[] }) {
  return (
    <nav className="reading-links" aria-label="Related articles">
      <h2>Further reading</h2>
      <ul>
        {slugs.map((slug) => {
          const story = findArticle(slug)!;
          return (
            <li key={slug}>
              <Link href={articlePath(slug)}>
                <small>{story.section}</small>
                <span>{story.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function ArticleLayout({ article }: { article: Article }) {
  const product = catalogueProducts.find((item) => item.id === article.productId)!;
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className={"editorial article-page opening-" + article.opening}
    >
      <article itemScope itemType="https://schema.org/Article">
        <meta itemProp="inLanguage" content="en-CA" />
        {siteOrigin && (
          <link
            itemProp="mainEntityOfPage"
            href={new URL(articlePath(article.slug), siteOrigin).href}
          />
        )}
        <link itemProp="image" href={article.cover.image.src} />
        <header className="article-cover">
          <div className="ed-frame">
            <nav aria-label="Breadcrumb" className="crumbs">
              <ol>
                <li>
                  <Link href="/journal">Journal</Link>
                </li>
                <li aria-current="page">{article.title}</li>
              </ol>
            </nav>
            <div className="article-opening">
              <div className="article-heading">
                <p className="shop-kicker" itemProp="articleSection">
                  {article.section}
                </p>
                <h1 itemProp="headline">{article.title}</h1>
                <p className="ed-deck" itemProp="description">
                  {article.description}
                </p>
                <p className="publication-line">
                  <span itemProp="author" itemScope itemType="https://schema.org/Organization">
                    <span itemProp="name">Valtier Journal</span>
                  </span>
                  <time itemProp="datePublished" dateTime={article.published}>
                    {new Intl.DateTimeFormat("en-CA", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                      timeZone: "UTC",
                    }).format(new Date(article.published))}
                  </time>
                </p>
              </div>
              <div className="article-plates">
                {[article.cover, ...(article.companion ? [article.companion] : [])].map(
                  (plate, i) => (
                    <figure key={plate.image.src}>
                      <JournalPhoto
                        image={plate.image}
                        sizes={
                          article.opening === "bench"
                            ? "(max-width: 32rem) 82vw, 390px"
                            : article.opening === "pair"
                              ? "(max-width: 45rem) 44vw, 350px"
                              : "(max-width: 45rem) 92vw, 640px"
                        }
                        lead={i === 0}
                      />
                      <figcaption>{plate.caption}</figcaption>
                    </figure>
                  ),
                )}
              </div>
            </div>
          </div>
        </header>
        <div className="ed-frame reader-layout">
          <nav className="chapter-index" aria-label="Essay contents">
            <p className="shop-kicker">In this essay</p>
            <ol>
              {article.chapters.map((chapter, i) => (
                <li key={chapter.title}>
                  <Link href={"#chapter-" + (i + 1)}>{chapter.title}</Link>
                </li>
              ))}
            </ol>
          </nav>
          <div className="article-body" itemProp="articleBody">
            {article.chapters.map((chapter, i) => (
              <section
                className="article-chapter"
                id={"chapter-" + (i + 1)}
                aria-labelledby={"chapter-title-" + (i + 1)}
                tabIndex={-1}
                key={chapter.title}
              >
                <div className="chapter-text">
                  <h2 id={"chapter-title-" + (i + 1)}>{chapter.title}</h2>
                  {chapter.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {chapter.plate && (
                  <figure className="margin-plate">
                    <JournalPhoto
                      image={chapter.plate.image}
                      sizes="(max-width:45rem) 80vw, 340px"
                    />
                    <figcaption>{chapter.plate.caption}</figcaption>
                  </figure>
                )}
                {chapter.pull && (
                  <aside className="margin-quote" aria-hidden="true">
                    <p>“{chapter.pull}”</p>
                  </aside>
                )}
              </section>
            ))}
          </div>
        </div>
      </article>
      <div className="ed-frame article-end">
        <div className="watch-note">
          <WatchPhoto asset={product.views.Front} sizes="160px" />
          <div>
            <small>Timepiece in this story</small>
            <h2>
              <Link href={productPath(product.id)}>{product.name}</Link>
            </h2>
          </div>
        </div>
        <ReadingLinks slugs={article.related} />
      </div>
    </main>
  );
}
