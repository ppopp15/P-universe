"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Card } from "@/components/motion/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/motion/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/motion/tabs";
import { t } from "@/lib/dict";
import type { Lang } from "@/lib/models";

/**
 * Shared top pill nav, composed from beUI components only:
 * Card (pill shell) + Tabs (Home / Models) + Select (language).
 */
export function SiteNav({
  active,
  lang,
  onLangChange,
}: {
  active: "home" | "models";
  lang: Lang;
  onLangChange: (lang: Lang) => void;
}) {
  const router = useRouter();

  // Prefetch both pages on mount so tapping the nav feels instant instead
  // of downloading the other page's code on click.
  useEffect(() => {
    router.prefetch("/");
    router.prefetch("/models/");
  }, [router]);

  return (
    <Card variant="muted" className="sticky top-0 z-50 rounded-full py-1">
      <div className="flex items-center justify-between gap-2 px-4 py-1">
        <Link href="/" aria-label={t(lang, "home")} className="shrink-0">
          <Image
            src="/P-universe/logo.svg"
            alt="P-universe"
            width={40}
            height={40}
            className="shrink-0 rounded-md"
          />
        </Link>
        <div className="flex items-center gap-2">
          <Tabs
            variant="pill"
            value={active}
            onValueChange={(v) =>
              router.push(v === "home" ? "/" : "/models/")
            }
          >
            <TabsList>
              <TabsTrigger value="home">{t(lang, "home")}</TabsTrigger>
              <TabsTrigger value="models">{t(lang, "models")}</TabsTrigger>
            </TabsList>
          </Tabs>
          <Select
            value={lang}
            onValueChange={(v) => onLangChange(v as Lang)}
          >
            <SelectTrigger className="w-32">
              <SelectValue placeholder={t(lang, "language")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="my">{t(lang, "burmese")}</SelectItem>
              <SelectItem value="en">{t(lang, "english")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
}
