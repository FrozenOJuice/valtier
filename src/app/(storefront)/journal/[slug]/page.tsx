import { pageMetadata } from "@/lib/site";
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
  return pageMetadata(
    "/journal/" + article.slug,
    article.title + " — Valtier Journal",
    article.description,
    article.cover.image,
    article,
  );
}
export default async function Page(props: Props) {
  return <ArticleLayout article={await resolveArticle(props)} />;
}
