import { useEffect, useState } from "react";
import { ErrorBoundary } from "@/components/error-boundary";
import { Profile } from "@/components/profile";
import { TopBar } from "@/components/top-bar";
import { isLang, UI, type Lang } from "@/lib/i18n";
import type { Data } from "@/lib/links";
import { get, put } from "@/lib/storage";

// ?lang=km in the link wins, then the saved choice.
function explicitLang(): Lang | null {
  const q = new URLSearchParams(location.search).get("lang");
  if (isLang(q)) return q;
  const saved = get("lang");
  return isLang(saved) ? saved : null;
}

const khmerBrowser = () => /^km/i.test(navigator.language || "");

export function App() {
  const [lang, setLang] = useState<Lang>(
    () => explicitLang() || (khmerBrowser() ? "km" : "en"),
  );
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    fetch("links.json", { cache: "no-cache" })
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then((d: Data) => {
        if (!explicitLang() && !khmerBrowser() && isLang(d.defaultLang))
          setLang(d.defaultLang);
        setData(d);
      })
      .catch(() => setFailed(true));
  }, []);

  const error = (
    <p className="rounded-xl border border-border-strong p-6">
      {UI[lang].error}
    </p>
  );

  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-10 focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
        href="#top"
      >
        {UI[lang].skip}
      </a>
      <div className="mx-auto max-w-120">
        <TopBar
          lang={lang}
          onLang={(l) => {
            put("lang", l);
            setLang(l);
          }}
        />
        <main id="top" className="enter">
          {failed ? (
            error
          ) : (
            <ErrorBoundary fallback={error}>
              {data && <Profile data={data} lang={lang} />}
            </ErrorBoundary>
          )}
        </main>
      </div>
    </>
  );
}
