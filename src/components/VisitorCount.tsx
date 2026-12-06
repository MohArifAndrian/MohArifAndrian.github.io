import { Users } from "lucide-react";
import { useEffect, useState } from "react";
import { useCopy } from "../i18n/useCopy";

const HIT_SESSION_KEY = "maa-visitor-hit-recorded";

const counterWorkspace = import.meta.env.VITE_COUNTERAPI_WORKSPACE as string | undefined;
const counterName = import.meta.env.VITE_COUNTERAPI_COUNTER as string | undefined;

function siteHitsId() {
  if (typeof window === "undefined") return "moharifandrian.github.io";
  const host = window.location.hostname;
  return host === "localhost" || host === "127.0.0.1" ? "moharifandrian.github.io" : host;
}

function parseHitsFromSvg(svg: string): number | null {
  const labeled = svg.match(/aria-label="hits:\s*([0-9,]+)"/i);
  if (labeled) return Number(labeled[1].replace(/,/g, ""));
  const titled = svg.match(/<title>hits:\s*([0-9,]+)/i);
  if (titled) return Number(titled[1].replace(/,/g, ""));
  return null;
}

function hitsSvgUrl(id: string, recordVisit: boolean) {
  const query = recordVisit ? `hit=${Date.now()}` : `read=${Date.now()}`;
  return `https://hits.sh/${encodeURIComponent(id)}.svg?${query}`;
}

async function fetchViaCounterApi(): Promise<number | null> {
  if (!counterWorkspace || !counterName) return null;
  const response = await fetch(
    `https://api.counterapi.dev/v2/${encodeURIComponent(counterWorkspace)}/${encodeURIComponent(counterName)}/up`,
    { cache: "no-store" },
  );
  if (!response.ok) return null;
  const json = (await response.json()) as { data?: { up_count?: number } };
  return json.data?.up_count ?? null;
}

type VisitorCountProps = {
  className?: string;
};

export function VisitorCount({ className }: VisitorCountProps) {
  const { ui, locale } = useCopy();
  const labels = ui.contact;
  const [count, setCount] = useState<number | null>(null);
  const [useBadge, setUseBadge] = useState(false);
  const [badgeSrc, setBadgeSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const id = siteHitsId();

    async function load() {
      try {
        const fromApi = await fetchViaCounterApi();
        if (fromApi != null) {
          if (!cancelled) {
            setCount(fromApi);
            setUseBadge(false);
          }
          return;
        }

        const recordVisit = !sessionStorage.getItem(HIT_SESSION_KEY);
        if (recordVisit) sessionStorage.setItem(HIT_SESSION_KEY, "1");

        if (import.meta.env.DEV) {
          const proxyPath = `/api/hits/${encodeURIComponent(id)}.svg?${recordVisit ? `hit=${Date.now()}` : `read=${Date.now()}`}`;
          const response = await fetch(proxyPath, { cache: "no-store" });
          if (response.ok) {
            const value = parseHitsFromSvg(await response.text());
            if (value != null && !cancelled) {
              setCount(value);
              setUseBadge(false);
              return;
            }
          }
        }

        if (!cancelled) {
          setUseBadge(true);
          setBadgeSrc(hitsSvgUrl(id, recordVisit));
        }
      } catch {
        if (!cancelled) {
          setUseBadge(true);
          setBadgeSrc(hitsSvgUrl(id, !sessionStorage.getItem(HIT_SESSION_KEY)));
        }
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
    loading && !useBadge && count == null
      ? "…"
      : count != null
        ? count.toLocaleString(locale === "en" ? "en-US" : "id-ID")
        : null;

  return (
    <article
      className={["rounded-[1.6rem] bg-night-2 p-7 ring-1 ring-white/5", className]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gold/15 text-gold">
          <Users size={20} strokeWidth={1.8} />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            {labels.visitorsLabel}
          </p>
          {useBadge && badgeSrc ? (
            <img
              src={badgeSrc}
              alt={labels.visitorsLabel}
              className="mt-3 h-10 max-w-full"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <p className="mt-2 text-4xl font-extrabold tabular-nums text-white">
              {display ?? labels.visitorsUnavailable}
            </p>
          )}
          <p className="mt-2 text-xs leading-5 text-muted">{labels.visitorsNote}</p>
        </div>
      </div>
    </article>
  );
}