export type Lang = "my" | "en";

import { DAY_1_AVA_BLOCKS } from "./chapters/day-1-ava";
import { DAY_2_KRIS_BLOCKS } from "./chapters/day-2-kris";
import { DAY_3_KHIN_BLOCKS } from "./chapters/day-3-khin";
import { DAY_4_PAUK_BLOCKS } from "./chapters/day-4-pauk";
import { DAY_5_EITONE_BLOCKS } from "./chapters/day-5-eitone";
import { DAY_6_PHYO_BLOCKS } from "./chapters/day-6-phyo";
import { DAY_8_NORAH_BLOCKS } from "./chapters/day-8-norah";
import { DAY_9_MYATHI_BLOCKS } from "./chapters/day-9-myathi";
import { DAY_10_KIMA_BLOCKS } from "./chapters/day-10-kima";
import { DAY_11_YOUPAN_BLOCKS } from "./chapters/day-11-youpan";
import { DAY_12_SUMMER_BLOCKS } from "./chapters/day-12-summer";
import { DAY_13_MATHANT_BLOCKS } from "./chapters/day-13-mathant";
import { DAY_14_HTET_BLOCKS } from "./chapters/day-14-htet";
import { DAY_15_FOURSOME_BLOCKS } from "./chapters/day-15-foursome";

export interface Localized {
  my: string;
  en: string;
}

export interface Model {
  id: string;
  /** Burmese name only — English nicknames are memory aids only. */
  name: string;
  /** Face photo for the model avatar, under /P-universe/models/. */
  avatar: string;
  age: number;
  role: Localized;
  breasts: Localized;
  butt: Localized;
  armpitHair: Localized;
  pubicHair: Localized;
  pussySize: Localized;
  labia: Localized;
  nipples: Localized;
  milk: Localized;
  squirting: Localized;
  kinky: Localized;
  traditional: Localized;
  cum: Localized;
}

const YES: Localized = { my: "ရှိ", en: "Yes" };
const NO: Localized = { my: "မရှိ", en: "No" };
const ALWAYS: Localized = { my: "အမြဲ", en: "Always" };
const SOMETIMES: Localized = { my: "တစ်ခါတစ်ရံ", en: "Sometimes" };
const BREASTS_BIG: Localized = { my: "ကြီး", en: "Big" };
const BREASTS_MEDIUM: Localized = { my: "အလတ်", en: "Medium" };
const BREASTS_SMALL: Localized = { my: "သေး", en: "Small" };
const BREASTS_VERY_BIG: Localized = { my: "အရမ်းကြီး", en: "Very big" };
const BUTT_BIG: Localized = { my: "ကြီး", en: "Big" };
const BUTT_NOT_BIG: Localized = { my: "မကြီး", en: "Not big" };
const BUTT_VERY_BIG: Localized = { my: "အရမ်းကြီး", en: "Very big" };
const PUBIC_NONE: Localized = { my: "မရှိ", en: "None" };
const PUBIC_NORMAL: Localized = { my: "ပုံမှန်", en: "Normal" };
const PUBIC_THICK: Localized = { my: "ထူ", en: "Thick" };
const PUBIC_LONG: Localized = { my: "ရှည်", en: "Long" };
const PUSSY_TIGHT: Localized = { my: "ကျပ်", en: "Tight" };
const PUSSY_WIDE: Localized = { my: "ကျယ်", en: "Wide" };
const PUSSY_BIG: Localized = { my: "ကြီး", en: "Big" };
const PUSSY_SMALL: Localized = { my: "သေး", en: "Small" };
const PUSSY_NORMAL: Localized = { my: "ပုံမှန်", en: "Normal" };
const LABIA_BIG: Localized = { my: "ကြီး", en: "Big" };
const LABIA_NORMAL: Localized = { my: "ပုံမှန်", en: "Normal" };
const NIPPLES_DARK: Localized = { my: "မည်း", en: "Dark" };
const NIPPLES_NORMAL: Localized = { my: "ပုံမှန်", en: "Normal" };
const KINKY_YES: Localized = { my: "ဟုတ်", en: "Yes" };
const KINKY_NO: Localized = { my: "မဟုတ်", en: "No" };
const TRAD_HIGH: Localized = { my: "အမြဲ", en: "Always" };
const TRAD_MID: Localized = { my: "တစ်ခါတစ်ရံ", en: "Sometimes" };
const TRAD_RARE: Localized = { my: "အလွန်ရှား", en: "Rarely" };

export const MODELS: Model[] = [
  { id: "ava", avatar: "/P-universe/models/ava.webp", name: "နန်းထက်", age: 22, role: { my: "ဂျူနီယာ ဒီဇိုင်နာ", en: "Junior Designer" }, breasts: BREASTS_BIG, butt: BUTT_BIG, armpitHair: YES, pubicHair: PUBIC_THICK, pussySize: PUSSY_TIGHT, labia: LABIA_NORMAL, nipples: NIPPLES_NORMAL, milk: NO, squirting: ALWAYS, kinky: KINKY_NO, traditional: TRAD_MID, cum: SOMETIMES },
  { id: "kris", avatar: "/P-universe/models/kris.webp", name: "ဆုနန္ဒာပြည့်", age: 35, role: { my: "စီနီယာရဲ့ ဇနီး", en: "Senior's wife" }, breasts: BREASTS_BIG, butt: BUTT_BIG, armpitHair: YES, pubicHair: PUBIC_THICK, pussySize: PUSSY_WIDE, labia: LABIA_BIG, nipples: NIPPLES_DARK, milk: YES, squirting: ALWAYS, kinky: KINKY_NO, traditional: TRAD_RARE, cum: ALWAYS },
  { id: "nang", avatar: "/P-universe/models/nang.webp", name: "နန်းနန်း", age: 25, role: { my: "အင်ဖလူယန်ဆာ", en: "Influencer" }, breasts: BREASTS_MEDIUM, butt: BUTT_BIG, armpitHair: NO, pubicHair: PUBIC_NONE, pussySize: PUSSY_TIGHT, labia: LABIA_NORMAL, nipples: NIPPLES_NORMAL, milk: NO, squirting: SOMETIMES, kinky: KINKY_NO, traditional: TRAD_RARE, cum: SOMETIMES },
  { id: "khin", avatar: "/P-universe/models/khin.webp", name: "လောလ", age: 33, role: { my: "သူငယ်ချင်း", en: "Friend" }, breasts: BREASTS_BIG, butt: BUTT_BIG, armpitHair: YES, pubicHair: PUBIC_THICK, pussySize: PUSSY_WIDE, labia: LABIA_BIG, nipples: NIPPLES_DARK, milk: YES, squirting: SOMETIMES, kinky: KINKY_YES, traditional: TRAD_MID, cum: ALWAYS },
  { id: "su-k", avatar: "/P-universe/models/su-k.webp", name: "ခင်စုစုခိုင်", age: 25, role: { my: "အတန်းဖော်", en: "Classmate" }, breasts: BREASTS_MEDIUM, butt: BUTT_BIG, armpitHair: NO, pubicHair: PUBIC_NORMAL, pussySize: PUSSY_TIGHT, labia: LABIA_NORMAL, nipples: NIPPLES_NORMAL, milk: NO, squirting: SOMETIMES, kinky: KINKY_NO, traditional: TRAD_HIGH, cum: SOMETIMES },
  { id: "thit-k", avatar: "/P-universe/models/thit-k.webp", name: "စုသစ္စာကျော်", age: 25, role: { my: "ဗီဒီယို အယ်ဒီတာရဲ့ ဇနီး", en: "Video Editor's wife" }, breasts: BREASTS_BIG, butt: BUTT_BIG, armpitHair: YES, pubicHair: PUBIC_THICK, pussySize: PUSSY_TIGHT, labia: LABIA_BIG, nipples: NIPPLES_DARK, milk: YES, squirting: SOMETIMES, kinky: KINKY_NO, traditional: TRAD_RARE, cum: SOMETIMES },
  { id: "myat-ei", avatar: "/P-universe/models/myat-ei.webp", name: "မြတ်အိအိစံ", age: 25, role: { my: "အိမ်နီးချင်း", en: "Neighbour" }, breasts: BREASTS_BIG, butt: BUTT_BIG, armpitHair: YES, pubicHair: PUBIC_THICK, pussySize: PUSSY_TIGHT, labia: LABIA_BIG, nipples: NIPPLES_DARK, milk: YES, squirting: SOMETIMES, kinky: KINKY_YES, traditional: TRAD_MID, cum: SOMETIMES },
  { id: "youpan", avatar: "/P-universe/models/youpan.webp", name: "ခင်ယုပန်", age: 26, role: { my: "ပရောဂျက် ကိုဩဒိနိတ်တာ", en: "Project Coordinator" }, breasts: BREASTS_SMALL, butt: BUTT_NOT_BIG, armpitHair: YES, pubicHair: PUBIC_NORMAL, pussySize: PUSSY_TIGHT, labia: LABIA_BIG, nipples: NIPPLES_NORMAL, milk: NO, squirting: SOMETIMES, kinky: KINKY_NO, traditional: TRAD_RARE, cum: SOMETIMES },
  { id: "phyo", avatar: "/P-universe/models/phyo.webp", name: "ဖြိုးသင်ဇာအောင်", age: 34, role: { my: "ဆော့ဖ်ဝဲ ဒီဗယ်လော့ပါ", en: "Software Developer" }, breasts: BREASTS_BIG, butt: BUTT_BIG, armpitHair: YES, pubicHair: PUBIC_THICK, pussySize: PUSSY_TIGHT, labia: LABIA_BIG, nipples: NIPPLES_DARK, milk: NO, squirting: SOMETIMES, kinky: KINKY_YES, traditional: TRAD_RARE, cum: SOMETIMES },
  { id: "mya", avatar: "/P-universe/models/mya.webp", name: "မြစံပါယ်", age: 30, role: { my: "ဆော့ဖ်ဝဲ ဒီဗယ်လော့ပါ", en: "Software Developer" }, breasts: BREASTS_BIG, butt: BUTT_BIG, armpitHair: YES, pubicHair: PUBIC_NORMAL, pussySize: PUSSY_TIGHT, labia: LABIA_NORMAL, nipples: NIPPLES_DARK, milk: NO, squirting: SOMETIMES, kinky: KINKY_NO, traditional: TRAD_RARE, cum: SOMETIMES },
  { id: "myathi", avatar: "/P-universe/models/myathi.webp", name: "မြတ်သီရိခိုင်", age: 25, role: { my: "ပရောဂျက် မန်နေဂျာ", en: "Project Manager" }, breasts: BREASTS_BIG, butt: BUTT_BIG, armpitHair: YES, pubicHair: PUBIC_THICK, pussySize: PUSSY_TIGHT, labia: LABIA_NORMAL, nipples: NIPPLES_NORMAL, milk: NO, squirting: SOMETIMES, kinky: KINKY_NO, traditional: TRAD_MID, cum: SOMETIMES },
  { id: "pauk", avatar: "/P-universe/models/pauk.webp", name: "ပေါက်ပေါက်", age: 18, role: { my: "ကျောင်းသူ", en: "Student" }, breasts: BREASTS_SMALL, butt: BUTT_NOT_BIG, armpitHair: NO, pubicHair: PUBIC_NONE, pussySize: PUSSY_TIGHT, labia: LABIA_NORMAL, nipples: NIPPLES_NORMAL, milk: NO, squirting: SOMETIMES, kinky: KINKY_NO, traditional: TRAD_RARE, cum: SOMETIMES },
  { id: "summer", avatar: "/P-universe/models/summer.webp", name: "Summerထား", age: 26, role: { my: "အီလပ်စထရေတာ", en: "Illustrator" }, breasts: BREASTS_BIG, butt: BUTT_BIG, armpitHair: YES, pubicHair: PUBIC_NORMAL, pussySize: PUSSY_TIGHT, labia: LABIA_NORMAL, nipples: NIPPLES_NORMAL, milk: NO, squirting: SOMETIMES, kinky: KINKY_NO, traditional: TRAD_RARE, cum: ALWAYS },
  { id: "kima", avatar: "/P-universe/models/kima.webp", name: "ခိမ", age: 30, role: { my: "ဂရပ်ဖစ် ဒီဇိုင်နာ", en: "Graphic Designer" }, breasts: BREASTS_MEDIUM, butt: BUTT_BIG, armpitHair: NO, pubicHair: PUBIC_NORMAL, pussySize: PUSSY_TIGHT, labia: LABIA_NORMAL, nipples: NIPPLES_NORMAL, milk: NO, squirting: ALWAYS, kinky: KINKY_NO, traditional: TRAD_MID, cum: ALWAYS },
  { id: "theinm", avatar: "/P-universe/models/theinm.webp", name: "သိမ်မွေ့", age: 30, role: { my: "မန်နေဂျာ", en: "Manager" }, breasts: BREASTS_BIG, butt: BUTT_BIG, armpitHair: YES, pubicHair: PUBIC_NORMAL, pussySize: PUSSY_WIDE, labia: LABIA_NORMAL, nipples: NIPPLES_NORMAL, milk: NO, squirting: SOMETIMES, kinky: KINKY_NO, traditional: TRAD_RARE, cum: SOMETIMES },
  { id: "eitone", avatar: "/P-universe/models/eitone.webp", name: "အိတုံ", age: 28, role: { my: "ဆော့ဖ်ဝဲ ဒီဗယ်လော့ပါ", en: "Software Developer" }, breasts: BREASTS_BIG, butt: BUTT_BIG, armpitHair: YES, pubicHair: PUBIC_NORMAL, pussySize: PUSSY_TIGHT, labia: LABIA_NORMAL, nipples: NIPPLES_NORMAL, milk: NO, squirting: ALWAYS, kinky: KINKY_NO, traditional: TRAD_MID, cum: ALWAYS },
  { id: "theinttz", avatar: "/P-universe/models/theinttz.webp", name: "သိန်းသန့်သန့်ဇင်", age: 25, role: { my: "HR", en: "HR" }, breasts: BREASTS_BIG, butt: BUTT_BIG, armpitHair: YES, pubicHair: PUBIC_NORMAL, pussySize: PUSSY_WIDE, labia: LABIA_BIG, nipples: NIPPLES_NORMAL, milk: NO, squirting: SOMETIMES, kinky: KINKY_YES, traditional: TRAD_HIGH, cum: SOMETIMES },
  { id: "kmz", avatar: "/P-universe/models/kmz.webp", name: "ခင်မေဇင်", age: 26, role: { my: "အမှုဆောင်", en: "Executive" }, breasts: BREASTS_SMALL, butt: BUTT_NOT_BIG, armpitHair: YES, pubicHair: PUBIC_NORMAL, pussySize: PUSSY_TIGHT, labia: LABIA_NORMAL, nipples: NIPPLES_NORMAL, milk: NO, squirting: SOMETIMES, kinky: KINKY_NO, traditional: TRAD_RARE, cum: SOMETIMES },
  { id: "htet", avatar: "/P-universe/models/htet.webp", name: "ထက်ထက်", age: 30, role: { my: "ဒီဇိုင်နာ", en: "Designer" }, breasts: BREASTS_SMALL, butt: BUTT_BIG, armpitHair: YES, pubicHair: PUBIC_NONE, pussySize: PUSSY_TIGHT, labia: LABIA_NORMAL, nipples: NIPPLES_NORMAL, milk: NO, squirting: SOMETIMES, kinky: KINKY_YES, traditional: TRAD_RARE, cum: SOMETIMES },
  { id: "jam", avatar: "/P-universe/models/jam.webp", name: "ဂျိမ်းစ်", age: 22, role: { my: "ဘားမှာ တွေ့တာ", en: "Met at a bar" }, breasts: BREASTS_MEDIUM, butt: BUTT_BIG, armpitHair: NO, pubicHair: PUBIC_NORMAL, pussySize: PUSSY_TIGHT, labia: LABIA_NORMAL, nipples: NIPPLES_NORMAL, milk: NO, squirting: SOMETIMES, kinky: KINKY_NO, traditional: TRAD_RARE, cum: SOMETIMES },
  { id: "amp", avatar: "/P-universe/models/amp.webp", name: "အေးမြတ်ဖြိုး", age: 28, role: { my: "အစားအသောက် ဘလော့ဂါ", en: "Food blogger" }, breasts: BREASTS_BIG, butt: BUTT_BIG, armpitHair: NO, pubicHair: PUBIC_LONG, pussySize: PUSSY_NORMAL, labia: LABIA_NORMAL, nipples: NIPPLES_NORMAL, milk: NO, squirting: SOMETIMES, kinky: KINKY_NO, traditional: TRAD_RARE, cum: SOMETIMES },
  { id: "mathant", avatar: "/P-universe/models/mathant.webp", name: "မသန့်", age: 34, role: { my: "ရွှေဆိုင် ပိုင်ရှင်", en: "Gold shop owner" }, breasts: BREASTS_BIG, butt: BUTT_BIG, armpitHair: YES, pubicHair: PUBIC_LONG, pussySize: PUSSY_NORMAL, labia: LABIA_BIG, nipples: NIPPLES_NORMAL, milk: NO, squirting: SOMETIMES, kinky: KINKY_NO, traditional: TRAD_HIGH, cum: ALWAYS },
  { id: "norah", avatar: "/P-universe/models/norah.webp", name: "နိုရာ", age: 33, role: { my: "ဂျင်မှာ တွေ့တာ", en: "Met at a gym" }, breasts: BREASTS_BIG, butt: BUTT_BIG, armpitHair: NO, pubicHair: PUBIC_NORMAL, pussySize: PUSSY_NORMAL, labia: LABIA_NORMAL, nipples: NIPPLES_NORMAL, milk: NO, squirting: SOMETIMES, kinky: KINKY_NO, traditional: TRAD_RARE, cum: SOMETIMES },
  { id: "eueu", avatar: "/P-universe/models/eueu.webp", name: "ရွှေစင်ဥ", age: 33, role: { my: "ဘဏ်", en: "Bank" }, breasts: BREASTS_MEDIUM, butt: BUTT_BIG, armpitHair: YES, pubicHair: PUBIC_LONG, pussySize: PUSSY_NORMAL, labia: LABIA_BIG, nipples: NIPPLES_NORMAL, milk: NO, squirting: SOMETIMES, kinky: KINKY_NO, traditional: TRAD_RARE, cum: SOMETIMES },
  { id: "httt", avatar: "/P-universe/models/httt.webp", name: "ထက်ထက်သန္ဒာသူ", age: 33, role: { my: "ဘဏ်", en: "Bank" }, breasts: BREASTS_MEDIUM, butt: BUTT_BIG, armpitHair: YES, pubicHair: PUBIC_LONG, pussySize: PUSSY_BIG, labia: LABIA_BIG, nipples: NIPPLES_NORMAL, milk: NO, squirting: SOMETIMES, kinky: KINKY_NO, traditional: TRAD_HIGH, cum: SOMETIMES },
  { id: "nini", avatar: "/P-universe/models/nini.webp", name: "နီနီဦး", age: 40, role: { my: "ဘော့စ်ရဲ့ ဇနီး", en: "Boss's wife" }, breasts: BREASTS_BIG, butt: BUTT_BIG, armpitHair: YES, pubicHair: PUBIC_LONG, pussySize: PUSSY_BIG, labia: LABIA_BIG, nipples: NIPPLES_DARK, milk: YES, squirting: ALWAYS, kinky: KINKY_YES, traditional: TRAD_HIGH, cum: ALWAYS },
  { id: "thpo", avatar: "/P-universe/models/thpo.webp", name: "သဲပို", age: 35, role: { my: "မားကတ်တင်း မန်နေဂျာရဲ့ ဇနီး", en: "Marketing manager's wife" }, breasts: BREASTS_BIG, butt: BUTT_BIG, armpitHair: YES, pubicHair: PUBIC_LONG, pussySize: PUSSY_BIG, labia: LABIA_BIG, nipples: NIPPLES_NORMAL, milk: NO, squirting: ALWAYS, kinky: KINKY_YES, traditional: TRAD_HIGH, cum: SOMETIMES },
  { id: "pep", avatar: "/P-universe/models/pep.webp", name: "အိချောစု", age: 33, role: { my: "သူငယ်ချင်းရဲ့ ဇနီး", en: "Friend's wife" }, breasts: BREASTS_BIG, butt: BUTT_BIG, armpitHair: YES, pubicHair: PUBIC_LONG, pussySize: PUSSY_BIG, labia: LABIA_BIG, nipples: NIPPLES_NORMAL, milk: NO, squirting: ALWAYS, kinky: KINKY_YES, traditional: TRAD_RARE, cum: ALWAYS },
  { id: "hsan", avatar: "/P-universe/models/hsan.webp", name: "ဆောင်းနှင်းစက်", age: 26, role: { my: "ဂိမ်းဆိုင်", en: "Game shop" }, breasts: BREASTS_BIG, butt: BUTT_BIG, armpitHair: NO, pubicHair: PUBIC_LONG, pussySize: PUSSY_SMALL, labia: LABIA_BIG, nipples: NIPPLES_NORMAL, milk: NO, squirting: SOMETIMES, kinky: KINKY_NO, traditional: TRAD_RARE, cum: SOMETIMES },
  { id: "shwe", avatar: "/P-universe/models/shwe.webp", name: "ရွှေရောင်နီ", age: 26, role: { my: "အရက်ဆိုင် ပိုင်ရှင်", en: "Liquor shop owner" }, breasts: BREASTS_VERY_BIG, butt: BUTT_VERY_BIG, armpitHair: YES, pubicHair: PUBIC_LONG, pussySize: PUSSY_BIG, labia: LABIA_BIG, nipples: NIPPLES_NORMAL, milk: NO, squirting: SOMETIMES, kinky: KINKY_NO, traditional: TRAD_RARE, cum: SOMETIMES },
];

/** Published chapters — JJ confirms a chapter first, then it is added here. */
export interface ChapterBlock {
  kind: "h2" | "h3" | "p" | "img" | "hr";
  /** Heading/paragraph text, or the image caption for "img". */
  text?: string;
  /** Public path of the photo for an "img" block, with its dimensions. */
  image?: string;
  width?: number;
  height?: number;
}

export interface Chapter {
  slug: string;
  title: string;
  modelId: string;
  blocks: ChapterBlock[];
}

export const CHAPTERS: Chapter[] = [
  {
    slug: "day-1-ava",
    title: "နေ့ ၁ — နန်းထက်",
    modelId: "ava",
    blocks: DAY_1_AVA_BLOCKS,
  },
  {
    slug: "day-2-kris",
    title: "နေ့ ၂ — ဆုနန္ဒာပြည့်",
    modelId: "kris",
    blocks: DAY_2_KRIS_BLOCKS,
  },
  {
    slug: "day-3-khin",
    title: "နေ့ ၃ — လောလ",
    modelId: "khin",
    blocks: DAY_3_KHIN_BLOCKS,
  },
  {
    slug: "day-4-pauk",
    title: "နေ့ ၄ — ပေါက်ပေါက်",
    modelId: "pauk",
    blocks: DAY_4_PAUK_BLOCKS,
  },
  {
    slug: "day-5-eitone",
    title: "နေ့ ၅ — အိတုံ",
    modelId: "eitone",
    blocks: DAY_5_EITONE_BLOCKS,
  },
  {
    slug: "day-6-phyo",
    title: "နေ့ ၆ — ဖြိုးသင်ဇာအောင်",
    modelId: "phyo",
    blocks: DAY_6_PHYO_BLOCKS,
  },
  {
    slug: "day-8-norah",
    title: "နေ့ ၈ — နိုရာ",
    modelId: "norah",
    blocks: DAY_8_NORAH_BLOCKS,
  },
  {
    slug: "day-9-myathi",
    title: "နေ့ ၉ — မြတ်သီရိခိုင်",
    modelId: "myathi",
    blocks: DAY_9_MYATHI_BLOCKS,
  },
  {
    slug: "day-10-kima",
    title: "နေ့ ၁၀ — ခိမ",
    modelId: "kima",
    blocks: DAY_10_KIMA_BLOCKS,
  },
  {
    slug: "day-11-youpan",
    title: "နေ့ ၁၁ — ခင်ယုပန်",
    modelId: "youpan",
    blocks: DAY_11_YOUPAN_BLOCKS,
  },
  {
    slug: "day-12-summer",
    title: "နေ့ ၁၂ — Summerထား",
    modelId: "summer",
    blocks: DAY_12_SUMMER_BLOCKS,
  },
  {
    slug: "day-13-mathant",
    title: "နေ့ ၁၃ — မသန့်",
    modelId: "mathant",
    blocks: DAY_13_MATHANT_BLOCKS,
  },
  {
    slug: "day-14-htet",
    title: "နေ့ ၁၄ — ထက်ထက်",
    modelId: "htet",
    blocks: DAY_14_HTET_BLOCKS,
  },
  {
    slug: "day-15-foursome",
    title: "နေ့ ၁၅ — design team",
    modelId: "ava",
    blocks: DAY_15_FOURSOME_BLOCKS,
  },
];
