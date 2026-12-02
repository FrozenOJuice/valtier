import { pageMetadata } from "@/lib/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { collections } from "@/data/catalogue";
import { CollectionLayout } from "@/components/catalogue/catalogue-layout";
type Props = { params: Promise<{ slug: string }> };
async function findCollection({ params }: Props) {
  const { slug } = await params;
  return collections.find((item) => item.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const collection = await findCollection(props);
  return pageMetadata(
    "/collections/" + collection.slug,
    collection.name + " Collection — Valtier",
    collection.description,
    collection.image,
  );
}
export default async function CollectionPage(props: Props) {
  await connection();
  return <CollectionLayout collection={await findCollection(props)} />;
}
