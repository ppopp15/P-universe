"use client";

import { useState } from "react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/motion/card";
import { Pagination } from "@/components/motion/pagination";
import { SiteNav } from "@/components/site-nav";
import { t } from "@/lib/dict";
import { CHAPTERS, type Lang } from "@/lib/models";

export function ChapterReader({ slug }: { slug: string }) {
  const [lang, setLang] = useState<Lang>("my");
  const [page, setPage] = useState(1);

  const chapter = CHAPTERS.find((item) => item.slug === slug);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-6">
      <SiteNav active="home" lang={lang} onLangChange={setLang} />

      <Card variant="muted">
        <CardHeader>
          <CardTitle>
            {chapter ? chapter.title : t(lang, "chapterNotFound")}
          </CardTitle>
          <CardDescription>{t(lang, "chapterNotFoundDesc")}</CardDescription>
        </CardHeader>
      </Card>

      <div className="flex justify-center">
        <Pagination
          totalPages={1}
          page={page}
          onPageChange={setPage}
          labels={{
            label: t(lang, "page"),
            previous: t(lang, "previous"),
            next: t(lang, "next"),
            back: t(lang, "back"),
            forward: t(lang, "forward"),
            page: t(lang, "page"),
          }}
        />
      </div>
    </main>
  );
}
