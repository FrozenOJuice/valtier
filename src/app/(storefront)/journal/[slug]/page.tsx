import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/editorial/publication";
import { articles, findArticle } from "@/data/journal/articles";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}
async function resolveArticle({ params }: Props) {
  const { slug } = await params;
  return findArticle(slug) ?? notFound();
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const article = await resolveArticle(props);
  return {
    title: article.title + " — Valtier Journal",
    description: article.description,
    authors: [{ name: "Valtier Journal" }],
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      siteName: "Valtier Journal",
      locale: "en_CA",
      section: article.section,
      publishedTime: article.published,
    },
  };
}
export default async function Page(props: Props) {
  return <ArticleLayout article={await resolveArticle(props)} />;
}
