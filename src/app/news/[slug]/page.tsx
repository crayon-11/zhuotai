import { notFound } from "next/navigation";
import { newsArticles } from "@/data/news";
import { NewsDetailClient } from "@/components/news/NewsDetailClient";

export function generateStaticParams() {
  return newsArticles.map((a) => ({ slug: a.slug }));
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = newsArticles.find((a) => a.slug === slug);
  if (!article) notFound();
  return <NewsDetailClient article={article} />;
}
