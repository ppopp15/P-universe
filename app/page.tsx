"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, ListFilter, Search } from "lucide-react";
import { BottomSheet } from "@/components/motion/bottom-sheet";
import {
  Card,
  CARD_TARGET_CLASS,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/motion/card";
import { Input } from "@/components/motion/input";
import { SiteNav } from "@/components/site-nav";
import { t } from "@/lib/dict";
import { CHAPTERS, MODELS, type Lang } from "@/lib/models";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("my");
  const [query, setQuery] = useState("");
  const [modelFilter, setModelFilter] = useState("all");
  const [filterOpen, setFilterOpen] = useState(false);

  const filtered = useMemo(
    () =>
      CHAPTERS.filter((chapter) => {
        if (modelFilter !== "all" && chapter.modelId !== modelFilter)
          return false;
        const q = query.trim().toLowerCase();
        if (q && !chapter.title.toLowerCase().includes(q)) return false;
        return true;
      }),
    [query, modelFilter],
  );

  const selectedModel = MODELS.find((model) => model.id === modelFilter);
  const filterLabel = selectedModel
    ? selectedModel.name
    : t(lang, "allModels");

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-6">
      <SiteNav active="home" lang={lang} onLangChange={setLang} />

      <div className="flex gap-3">
        <Input
          className="flex-1"
          leftIcon={<Search />}
          placeholder={t(lang, "searchPlaceholder")}
          value={query}
          onChange={setQuery}
        />
        <button
          type="button"
          onClick={() => setFilterOpen(true)}
          aria-label={t(lang, "filterByModel")}
          className="press flex h-11 w-56 shrink-0 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:border-border-strong"
        >
          <ListFilter
            className="size-4 shrink-0 text-muted-foreground"
            aria-hidden
          />
          <span className="min-w-0 flex-1 truncate text-left">
            {filterLabel}
          </span>
          <ChevronDown
            className="size-4 shrink-0 text-muted-foreground"
            aria-hidden
          />
        </button>
      </div>

      <BottomSheet
        open={filterOpen}
        onOpenChange={setFilterOpen}
        snapPoints={[0.6, 0.92]}
        title={t(lang, "filterByModel")}
      >
        <div className="flex flex-col gap-1 pb-2">
          {[{ id: "all", name: t(lang, "allModels") }, ...MODELS].map(
            (option) => {
              const active = modelFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => {
                    setModelFilter(option.id);
                    setFilterOpen(false);
                  }}
                  aria-current={active || undefined}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-xl px-3 py-3 text-left text-sm transition-colors",
                    active
                      ? "bg-accent/10 font-medium text-accent"
                      : "text-foreground hover:bg-muted",
                  )}
                >
                  <span className="min-w-0 truncate">{option.name}</span>
                  {active ? (
                    <Check className="size-4 shrink-0" aria-hidden />
                  ) : null}
                </button>
              );
            },
          )}
        </div>
      </BottomSheet>

      <h1 className="text-4xl font-semibold">
        {t(lang, "publishedChapters")}
      </h1>

      {filtered.length === 0 ? (
        <Card variant="muted">
          <CardHeader>
            <CardTitle>
              {modelFilter === "all"
                ? t(lang, "noChapters")
                : t(lang, "noChaptersForModel")}
            </CardTitle>
            <CardDescription>{t(lang, "noChaptersDesc")}</CardDescription>
          </CardHeader>
        </Card>
      ) : (
        filtered.map((chapter) => (
          <Card key={chapter.slug} variant="muted" size="compact" interactive>
            <CardHeader className="flex items-center justify-between gap-3">
              <CardTitle className="text-3xl">{chapter.title}</CardTitle>
              <CardAction className="self-center">
                <Link
                  href={`/chapters/${chapter.slug}`}
                  className={cn(
                    CARD_TARGET_CLASS,
                    "inline-flex items-center justify-center rounded-full border border-border bg-transparent px-5 py-2.5 text-base font-medium text-foreground transition-colors hover:border-border-strong hover:bg-muted",
                  )}
                >
                  {t(lang, "read")}
                </Link>
              </CardAction>
            </CardHeader>
          </Card>
        ))
      )}
    </main>
  );
}
