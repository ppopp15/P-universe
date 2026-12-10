import { ChapterReader } from "@/components/chapter-reader";
import { CHAPTERS } from "@/lib/models";

export function generateStaticParams() {
  // Chapters are added only after JJ confirms them. With none confirmed yet,
  // export one placeholder slug so the reader template exists in the static
  // export; it renders the "not published yet" card. Once real chapters are
  // added, this falls back to the real chapter slugs only.
  if (CHAPTERS.length === 0) return [{ slug: "coming-soon" }];
  return CHAPTERS.map((chapter) => ({ slug: chapter.slug }));
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ChapterReader slug={slug} />;
}
