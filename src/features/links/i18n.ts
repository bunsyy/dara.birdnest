// The languages in the switcher, in the order shown. `name` is written in the language itself,
// so a visitor can find theirs even when the page is in one they can't read. `tag` is the HTML
// lang value: zh-Hant (Traditional) makes the browser pick Traditional glyphs for Chinese.
export const LANGS = [
  { code: "km", name: "ខ្មែរ", tag: "km" },
  { code: "en", name: "English", tag: "en" },
  { code: "zh", name: "中文", tag: "zh-Hant" },
] as const

export type Lang = (typeof LANGS)[number]["code"]

export const UI = {
  en: {
    skip: "Skip to links",
    language: "Language",
    rights: "All rights reserved.",
    toDark: "Switch to dark mode",
    toLight: "Switch to light mode",
    moreNumbers: "Show more numbers",
    otherNumbers: "More numbers",
    telegram: "Message on Telegram",
    message: "Message",
    mainNumber: "Main number",
    copy: "Copy",
    copied: "Copied",
    locationTitle: "Shop Location",
    directions: "Directions",
    error:
      "Couldn’t load links.json. Check that the file exists and is valid JSON. If you opened this file from your computer, view it through GitHub Pages or a local server instead.",
  },
  km: {
    skip: "រំលងទៅតំណភ្ជាប់",
    language: "ភាសា",
    rights: "រក្សាសិទ្ធិគ្រប់យ៉ាង។",
    toDark: "ប្ដូរទៅរបៀបងងឹត",
    toLight: "ប្ដូរទៅរបៀបភ្លឺ",
    moreNumbers: "បង្ហាញលេខផ្សេងទៀត",
    otherNumbers: "លេខផ្សេងទៀត",
    telegram: "ផ្ញើសារតាម Telegram",
    message: "ផ្ញើសារ",
    mainNumber: "លេខគោល",
    copy: "ចម្លង",
    copied: "បានចម្លង",
    locationTitle: "ទីតាំងហាង",
    directions: "នាំផ្លូវ",
    error:
      "មិនអាចផ្ទុក links.json បានទេ។ សូមពិនិត្យថាឯកសារមាន ហើយជា JSON ត្រឹមត្រូវ។ បើអ្នកបើកឯកសារនេះពីកុំព្យូទ័រ សូមបើកតាមរយៈ GitHub Pages ឬម៉ាស៊ីនមេក្នុងតំបន់វិញ។",
  },
  zh: {
    skip: "跳到連結",
    language: "語言",
    rights: "版權所有。",
    toDark: "切換到深色模式",
    toLight: "切換到淺色模式",
    moreNumbers: "顯示更多號碼",
    otherNumbers: "更多號碼",
    telegram: "透過 Telegram 傳訊息",
    message: "傳訊息",
    mainNumber: "主要號碼",
    copy: "複製",
    copied: "已複製",
    locationTitle: "店铺位置",
    directions: "导航",
    error:
      "無法載入 links.json。請檢查檔案是否存在，並且是有效的 JSON。如果您是從電腦上直接開啟此檔案，請改用 GitHub Pages 或本機伺服器檢視。",
  },
} as const

// Any text in links.json can be a string or {"en": "...", "km": "...", "zh": "..."}.
export type Text = string | Partial<Record<Lang, string>>

export function tr(v: Text | null | undefined, lang: Lang): string {
  if (v == null) return ""
  if (typeof v === "string") return v
  return v[lang] || v.en || v.km || v.zh || ""
}

export const langTag = (lang: Lang) => LANGS.find((l) => l.code === lang)?.tag ?? lang

export function isLang(v: unknown): v is Lang {
  return LANGS.some((l) => l.code === v)
}
