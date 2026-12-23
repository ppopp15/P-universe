"use client";

import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/motion/card";
import { SiteNav } from "@/components/site-nav";
import { t } from "@/lib/dict";
import { CHAPTERS, type Lang } from "@/lib/models";

export function ChapterReader({ slug }: { slug: string }) {
  const [lang, setLang] = useState<Lang>("my");
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const chapter = CHAPTERS.find((item) => item.slug === slug);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-6">
      <SiteNav active="home" lang={lang} onLangChange={setLang} />

      {!chapter ? (
        <Card variant="muted">
          <CardHeader>
            <CardTitle>{t(lang, "chapterNotFound")}</CardTitle>
            <CardDescription>
              {t(lang, "chapterNotFoundDesc")}
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <Card variant="muted">
          <CardHeader>
            <CardTitle className="text-5xl">{chapter.title}</CardTitle>
          </CardHeader>
          <div className="flex flex-col gap-6 px-6 pb-6">
            {chapter.blocks.map((block, i) =>
              block.kind === "hr" ? (
                <hr key={i} className="my-4 border-border" />
              ) : block.kind === "h2" ? (
                <h2 key={i} className="mt-8 text-4xl font-semibold">
                  {block.text}
                </h2>
              ) : block.kind === "h3" ? (
                <h3 key={i} className="mt-6 text-2xl font-semibold">
                  {block.text}
                </h3>
              ) : block.kind === "img" ? (
                <figure
                  key={i}
                  className="flex flex-col items-center gap-2"
                >
                  <Image
                    src={block.image ?? ""}
                    alt={block.text ?? chapter.title}
                    width={block.width ?? 768}
                    height={block.height ?? 1024}
                    className="w-full max-w-md rounded-2xl"
                  />
                  {block.text ? (
                    <figcaption className="text-center text-sm text-muted-foreground">
                      {block.text}
                    </figcaption>
                  ) : null}
                </figure>
              ) : (
                <p
                  key={i}
                  className="whitespace-pre-line text-lg leading-loose"
                >
                  {block.text}
                </p>
              ),
            )}
          </div>
        </Card>
      )}
      {showTop ? (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label={t(lang, "backToTop")}
          className="fixed bottom-6 right-6 z-50 flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-lg transition-opacity hover:border-border-strong"
        >
          <ArrowUp className="size-5" aria-hidden />
        </button>
      ) : null}
    </main>
  );
}
