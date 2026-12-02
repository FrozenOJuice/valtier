import { pageMetadata } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { articles, articlePath } from "@/data/journal/articles";
import { JournalPhoto } from "@/components/editorial/publication";
export const metadata: Metadata = pageMetadata(
  "/journal",
  "Journal — Valtier",
  "Essays on watch design, dial surfaces, automatic movements and the construction of Contour.",
  articles[0]!.cover.image,
);
export default function Journal() {
  const [lead, ...others] = articles;
  if (!lead) throw new Error("The Journal needs a lead article.");
  return (
    <main id="main-content" tabIndex={-1} className="editorial journal-index ed-frame">
      <header className="journal-masthead">
        <h1>Journal</h1>
        <p>Notes on the shape, surface and mechanics of a watch.</p>
      </header>
      <article className="journal-feature">
        <div className="journal-feature-copy">
          <p className="shop-kicker">{lead.section}</p>
          <h2>{lead.title}</h2>
          <p className="ed-deck">{lead.description}</p>
          <Link className="ed-link journal-feature-link" href={articlePath(lead.slug)}>
            Read the essay<span className="sr-only">, {lead.title}</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="journal-feature-photo">
          <JournalPhoto image={lead.cover.image} sizes="(max-width:45rem) 92vw, 60vw" lead />
        </div>
      </article>
      <section className="journal-contents">
        <h2>More essays</h2>
        <div>
          {others.map((story) => (
            <article key={story.slug}>
              <Link href={articlePath(story.slug)}>
                <JournalPhoto
                  image={story.thumbnail ?? story.cover.image}
                  sizes="(max-width:45rem) 95px, 150px"
                />
                <div>
                  <small>{story.section}</small>
                  <h3>{story.title}</h3>
                  <p>{story.description}</p>
                </div>
                <i aria-hidden="true">↗</i>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
