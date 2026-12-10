"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/motion/card";
import { Input } from "@/components/motion/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/motion/select";
import { SiteNav } from "@/components/site-nav";
import { t } from "@/lib/dict";
import { CHAPTERS, MODELS, type Lang } from "@/lib/models";

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("my");
  const [query, setQuery] = useState("");
  const [modelFilter, setModelFilter] = useState("all");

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
        <Select value={modelFilter} onValueChange={setModelFilter}>
          <SelectTrigger className="w-56 shrink-0">
            <SelectValue placeholder={t(lang, "filterByModel")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t(lang, "allModels")}</SelectItem>
            {MODELS.map((model) => (
              <SelectItem key={model.id} value={model.id}>
                {model.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <h1 className="text-lg font-semibold">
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
          <Card key={chapter.slug} variant="muted" size="compact">
            <CardHeader>
              <CardTitle>{chapter.title}</CardTitle>
              <CardAction>
                <Link
                  href={`/chapters/${chapter.slug}`}
                  className="text-sm font-medium text-primary hover:underline"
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
