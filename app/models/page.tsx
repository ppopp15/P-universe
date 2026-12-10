"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Avatar } from "@/components/motion/avatar-group";
import {
  CARD_TARGET_CLASS,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/motion/card";
import { Input } from "@/components/motion/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/motion/tabs";
import type { TableColumn, TableProps } from "@/components/motion/table";
import { SiteNav } from "@/components/site-nav";
import { t } from "@/lib/dict";
import { MODELS, type Lang, type Model } from "@/lib/models";

// The comparison table is heavy; load its code only when its tab is opened.
const ComparisonTable = dynamic(
  () => import("@/components/motion/table").then((m) => m.Table),
  {
    loading: () => (
      <div className="flex h-40 items-center justify-center text-sm text-muted-foreground">
        ...
      </div>
    ),
  },
  // dynamic() erases the table's generic; pin it to this page's row type.
) as React.ComponentType<TableProps<TableRow>>;

type TraitRow = [string, string];

function traitRows(model: Model, lang: Lang): TraitRow[] {
  return [
    [t(lang, "age"), String(model.age)],
    [t(lang, "role"), model.role[lang]],
    [t(lang, "breasts"), model.breasts[lang]],
    [t(lang, "butt"), model.butt[lang]],
    [t(lang, "armpitHair"), model.armpitHair[lang]],
    [t(lang, "pubicHair"), model.pubicHair[lang]],
    [t(lang, "pussySize"), model.pussySize[lang]],
    [t(lang, "labia"), model.labia[lang]],
    [t(lang, "nipples"), model.nipples[lang]],
    [t(lang, "milk"), model.milk[lang]],
    [t(lang, "squirting"), model.squirting[lang]],
    [t(lang, "kinky"), model.kinky[lang]],
    [t(lang, "traditional"), model.traditional[lang]],
    [t(lang, "cum"), model.cum[lang]],
  ];
}

type TableRow = Record<string, string | number>;

export default function ModelsPage() {
  const [lang, setLang] = useState<Lang>("my");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("ava");
  const [tab, setTab] = useState("profile");

  const visibleModels = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MODELS;
    return MODELS.filter(
      (model) =>
        model.name.toLowerCase().includes(q) ||
        model.role[lang].toLowerCase().includes(q),
    );
  }, [query, lang]);

  const selected =
    MODELS.find((model) => model.id === selectedId) ?? MODELS[0];

  const rows: TableRow[] = useMemo(
    () =>
      MODELS.map((model) => ({
        id: model.id,
        name: model.name,
        age: model.age,
        role: model.role[lang],
        breasts: model.breasts[lang],
        butt: model.butt[lang],
        armpitHair: model.armpitHair[lang],
        pubicHair: model.pubicHair[lang],
        pussySize: model.pussySize[lang],
        labia: model.labia[lang],
        nipples: model.nipples[lang],
        milk: model.milk[lang],
        squirting: model.squirting[lang],
        kinky: model.kinky[lang],
        traditional: model.traditional[lang],
        cum: model.cum[lang],
      })),
    [lang],
  );

  const columns: TableColumn<TableRow>[] = useMemo(
    () => [
      { key: "name", header: t(lang, "name"), sortable: true, width: "160px" },
      { key: "age", header: t(lang, "age"), sortable: true, width: "80px", align: "right" },
      { key: "role", header: t(lang, "role"), width: "180px" },
      { key: "breasts", header: t(lang, "breasts"), width: "110px" },
      { key: "butt", header: t(lang, "butt"), width: "110px" },
      { key: "armpitHair", header: t(lang, "armpitHair"), width: "120px" },
      { key: "pubicHair", header: t(lang, "pubicHair"), width: "120px" },
      { key: "pussySize", header: t(lang, "pussySize"), width: "130px" },
      { key: "labia", header: t(lang, "labia"), width: "110px" },
      { key: "nipples", header: t(lang, "nipples"), width: "110px" },
      { key: "milk", header: t(lang, "milk"), width: "90px" },
      { key: "squirting", header: t(lang, "squirting"), width: "130px" },
      { key: "kinky", header: t(lang, "kinky"), width: "100px" },
      { key: "traditional", header: t(lang, "traditional"), width: "150px" },
      { key: "cum", header: t(lang, "cum"), width: "170px" },
    ],
    [lang],
  );

  const profileContent = (
    <div className="flex gap-6 p-6">
      <div className="w-72 shrink-0">
        <h2 className="mb-4 text-3xl font-semibold">
          {t(lang, "modelLists")}
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {visibleModels.map((model) => (
            <Card
              key={model.id}
              variant="muted"
              size="compact"
              interactive
              selected={model.id === selected.id}
            >
              <CardContent className="flex flex-col items-center gap-2 py-3">
                <Avatar name={model.name} src={model.avatar} size="lg" />
                <span
                  className={
                    model.id === selected.id
                      ? "text-sm font-medium text-accent"
                      : "text-sm text-muted-foreground"
                  }
                >
                  {model.name}
                </span>
              </CardContent>
              <button
                type="button"
                aria-label={model.name}
                onClick={() => setSelectedId(model.id)}
                className={CARD_TARGET_CLASS}
              />
            </Card>
          ))}
        </div>
        {visibleModels.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">
            {t(lang, "noModelsFound")}
          </p>
        ) : null}
      </div>

      <Card variant="muted" className="min-w-0 flex-1 self-start sticky top-6">
        <CardHeader>
          <CardTitle as="h3" className="text-3xl">{t(lang, "modelProfileDetails")}</CardTitle>
          <CardDescription>
            {selected.name} · {selected.role[lang]} · {t(lang, "age")}{" "}
            {selected.age}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <dl className="divide-y divide-border">
            {traitRows(selected, lang).map(([label, value]) => (
              <div
                key={label}
                className="flex items-center justify-between gap-4 py-2.5 first:pt-0 last:pb-0"
              >
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-6">
      <SiteNav active="models" lang={lang} onLangChange={setLang} />

      <Input
        leftIcon={<Search />}
        placeholder={t(lang, "searchModelsPlaceholder")}
        value={query}
        onChange={setQuery}
      />

      <Tabs variant="pill" value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="profile">
            {t(lang, "modelProfile")}
          </TabsTrigger>
          <TabsTrigger value="table">
            {t(lang, "comparisonTable")}
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="rounded-[2rem] bg-card">
        {tab === "profile" ? (
          profileContent
        ) : (
          <div className="p-6">
            <ComparisonTable
              data={rows}
              columns={columns}
              resizable
              reorderable
              defaultSort={{ key: "name", direction: "asc" }}
              height={560}
              rowHeight={52}
              className="rounded-2xl"
            />
          </div>
        )}
      </div>
    </main>
  );
}
