import { ICONS } from "@/lib/icons";

export function BrandIcon({ slug }: { slug?: string }) {
  if (!slug || !Object.hasOwn(ICONS, slug)) return null;
  const { hex, path } = ICONS[slug];
  // Black logos follow the text colour so they show on dark.
  const mono = hex === "181717" || hex === "000000";
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={mono ? "size-6 text-foreground" : "size-6"}
    >
      <path d={path} fill={mono ? "currentColor" : `#${hex}`} />
    </svg>
  );
}
