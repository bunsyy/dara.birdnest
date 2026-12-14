// The languages in the switcher. `name` is written in the language itself, so a visitor can find
// theirs even when the page is in one they can't read.
export const LANGS = [
  { code: "en", name: "English" },
  { code: "km", name: "ខ្មែរ" },
  { code: "zh", name: "中文" },
] as const

export type Lang = (typeof LANGS)[number]["code"]

export const UI = {
  en: {
    skip: "Skip to links",
    language: "Language",
    toDark: "Switch to dark mode",
    toLight: "Switch to light mode",
    error:
      "Couldn’t load links.json. Check that the file exists and is valid JSON. If you opened this file from your computer, view it through GitHub Pages or a local server instead.",
  },
  km: {
    skip: "រំលងទៅតំណភ្ជាប់",
    language: "ភាសា",
    toDark: "ប្ដូរទៅរបៀបងងឹត",
    toLight: "ប្ដូរទៅរបៀបភ្លឺ",
    error:
      "មិនអាចផ្ទុក links.json បានទេ។ សូមពិនិត្យថាឯកសារមាន ហើយជា JSON ត្រឹមត្រូវ។ បើអ្នកបើកឯកសារនេះពីកុំព្យូទ័រ សូមបើកតាមរយៈ GitHub Pages ឬម៉ាស៊ីនមេក្នុងតំបន់វិញ។",
  },
  zh: {
    skip: "跳到链接",
    language: "语言",
    toDark: "切换到深色模式",
    toLight: "切换到浅色模式",
    error:
      "无法加载 links.json。请检查文件是否存在，并且是有效的 JSON。如果您是从电脑上直接打开此文件，请改用 GitHub Pages 或本地服务器查看。",
  },
} as const

// Any text in links.json can be a string or {"en": "...", "km": "...", "zh": "..."}.
export type Text = string | Partial<Record<Lang, string>>

export function tr(v: Text | null | undefined, lang: Lang): string {
  if (v == null) return ""
  if (typeof v === "string") return v
  return v[lang] || v.en || v.km || v.zh || ""
}

export function isLang(v: unknown): v is Lang {
  return LANGS.some((l) => l.code === v)
}
