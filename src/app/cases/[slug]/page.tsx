import { notFound } from "next/navigation";
import { caseStudies } from "@/data/cases";
import { CaseDetailClient } from "@/components/cases/CaseDetailClient";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function CaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = caseStudies.find((c) => c.slug === slug);
  if (!item) notFound();
  return <CaseDetailClient item={item} />;
}
