import { useEffect, useState } from "react";
import { get, put } from "./storage";

// The script in index.html has already set the class before first paint.
export function useTheme() {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]',
    );
    if (meta) meta.content = dark ? "#0b0c0e" : "#eef0f3";
  }, [dark]);

  // Follow the device until the visitor chooses.
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-color-scheme: dark)");
    const follow = (e: MediaQueryListEvent) => {
      if (!get("theme")) setDark(e.matches);
    };
    mq?.addEventListener?.("change", follow);
    return () => mq?.removeEventListener?.("change", follow);
  }, []);

  const toggle = () => {
    put("theme", dark ? "light" : "dark");
    setDark(!dark);
  };

  return { dark, toggle };
}
