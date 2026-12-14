import type { Text } from "./i18n";

export type Item = {
  url?: string;
  title?: Text;
  note?: Text;
  label?: Text;
  icon?: string;
  primary?: boolean;
};

export type Data = {
  defaultLang?: string;
  name?: Text;
  bio?: Text;
  avatar?: string;
  links?: Item[];
  socials?: Item[];
};

// Never loosen this list: links.json must not be able to run code.
export function safe(url: unknown): string | null {
  if (typeof url !== "string") return null;
  try {
    const p = new URL(url, location.href).protocol;
    return ["https:", "http:", "mailto:", "tel:"].includes(p) ? url : null;
  } catch {
    return null;
  }
}

// Web links open in a new tab; mail and phone links stay put.
export function linkProps(url: string) {
  return /^https?:/i.test(url)
    ? { href: url, target: "_blank", rel: "noopener noreferrer" }
    : { href: url };
}
