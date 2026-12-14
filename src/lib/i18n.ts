export type Lang = "en" | "km";

export const UI = {
  en: {
    skip: "Skip to links",
    language: "Language",
    toDark: "Switch to dark mode",
    toLight: "Switch to light mode",
    suffix: "all my links",
    error:
      "Couldn’t load links.json. Check that the file exists and is valid JSON. If you opened this file from your computer, view it through GitHub Pages or a local server instead.",
  },
  km: {
    skip: "រំលងទៅតំណភ្ជាប់",
    language: "ភាសា",
    toDark: "ប្ដូរទៅរបៀបងងឹត",
    toLight: "ប្ដូរទៅរបៀបភ្លឺ",
    suffix: "តំណភ្ជាប់ទាំងអស់របស់ខ្ញុំ",
    error:
      "មិនអាចផ្ទុក links.json បានទេ។ សូមពិនិត្យថាឯកសារមាន ហើយជា JSON ត្រឹមត្រូវ។ បើអ្នកបើកឯកសារនេះពីកុំព្យូទ័រ សូមបើកតាមរយៈ GitHub Pages ឬម៉ាស៊ីនមេក្នុងតំបន់វិញ។",
  },
} as const;

// Any text in links.json can be a string or {"en": "...", "km": "..."}.
export type Text = string | { en?: string; km?: string };

export function tr(v: Text | null | undefined, lang: Lang): string {
  if (v == null) return "";
  if (typeof v === "string") return v;
  return v[lang] || v.en || v.km || "";
}

export function isLang(v: unknown): v is Lang {
  return v === "en" || v === "km";
}
