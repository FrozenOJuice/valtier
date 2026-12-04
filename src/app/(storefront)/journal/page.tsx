import { pageMetadata } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { articles, articlePath } from "@/data/journal/articles";
import { JournalPhoto } from "@/components/editorial/publication";
export const metadata: Metadata = pageMetadata(
  "/journal",
  "Journal — Valtier",
  "Essays on watch design, dial surfaces, automatic movements and the construction of Bloom and Aperture.",
  articles[0]!.thumbnail ?? articles[0]!.cover.image,
);
export default function Journal() {
  const [lead, ...otherArticles] = articles;
  if (!lead) return null;
  return (
    <main id="main-content" tabIndex={-1} className="editorial issue-index ed-frame">
      <header className="issue-mast">
        <h1>Journal</h1>
      </header>
      <article className="issue-lead">
        <Link href={articlePath(lead.slug)}>
          <div className="issue-photo">
            <JournalPhoto
              image={lead.thumbnail ?? lead.cover.image}
              sizes="(max-width:45rem) 95vw, 640px"
              lead
            />
          </div>
          <div className="issue-feature-copy">
            <p className="shop-kicker">{lead.section}</p>
            <h2>{lead.title}</h2>
            <p>{lead.description}</p>
            <span className="editorial-action">Read the essay</span>
          </div>
        </Link>
      </article>
      <section className="journal-index" aria-labelledby="journal-essays">
        <h2 id="journal-essays">Essays</h2>
        <ul>
          {otherArticles.map((article) => (
            <li key={article.slug}>
              <div className="issue-photo">
                <JournalPhoto
                  image={article.thumbnail ?? article.cover.image}
                  sizes="(max-width:45rem) 29vw, 176px"
                />
              </div>
              <div className="issue-caption">
                <small>{article.section}</small>
                <h3>
                  <Link href={articlePath(article.slug)}>{article.title}</Link>
                </h3>
                <p>{article.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
