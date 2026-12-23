import { notFound } from "next/navigation";
import { solutions } from "@/data/solutions";
import { SolutionDetailClient } from "@/components/solutions/SolutionDetailClient";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = solutions.find((s) => s.slug === slug);
  if (!solution) notFound();
  return <SolutionDetailClient solution={solution} />;
}
