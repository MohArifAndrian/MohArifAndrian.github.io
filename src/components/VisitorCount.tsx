import { Users } from "lucide-react";
import { useEffect, useState } from "react";
import { useCopy } from "../i18n/useCopy";

const SESSION_CACHE_KEY = "maa-visitor-count";

function siteHitsId() {
  if (typeof window === "undefined") return "mas-andrian.github.io";
  const host = window.location.hostname;
  return host === "localhost" || host === "127.0.0.1" ? "mas-andrian.github.io" : host;
}

function parseHitsFromSvg(svg: string): number | null {
  const labeled = svg.match(/aria-label="hits:\s*([0-9,]+)"/i);
  if (labeled) return Number(labeled[1].replace(/,/g, ""));
  const titled = svg.match(/<title>hits:\s*([0-9,]+)/i);
  if (titled) return Number(titled[1].replace(/,/g, ""));
  return null;
}

export function VisitorCount() {
  const { ui, locale } = useCopy();
  const labels = ui.contact;
  const [count, setCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const cached = sessionStorage.getItem(SESSION_CACHE_KEY);
        if (cached) {
          const parsed = Number(cached);
          if (!Number.isNaN(parsed)) {
            if (!cancelled) setCount(parsed);
            return;
          }
        }

        const response = await fetch(`https://hits.sh/${encodeURIComponent(siteHitsId())}.svg`, {
          cache: "no-store",
        });
        if (!response.ok) throw new Error("hits unavailable");
        const svg = await response.text();
        const value = parseHitsFromSvg(svg);
        if (value == null) throw new Error("parse failed");

        sessionStorage.setItem(SESSION_CACHE_KEY, String(value));
        if (!cancelled) setCount(value);
      } catch {
        if (!cancelled) setCount(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const display =
    loading && count == null
      ? "…"
      : count != null
        ? count.toLocaleString(locale === "en" ? "en-US" : "id-ID")
        : labels.visitorsUnavailable;

  return (
    <article className="rounded-[1.6rem] bg-night-2 p-7 ring-1 ring-white/5">
      <div className="flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gold/15 text-gold">
          <Users size={20} strokeWidth={1.8} />
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            {labels.visitorsLabel}
          </p>
          <p className="mt-2 text-4xl font-extrabold tabular-nums text-white">{display}</p>
          <p className="mt-2 text-xs leading-5 text-muted">{labels.visitorsNote}</p>
        </div>
      </div>
    </article>
  );
}