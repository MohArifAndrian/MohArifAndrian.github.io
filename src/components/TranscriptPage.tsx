import { useEffect } from "react";
import {
  formatSksShare,
  transcriptComputingSks,
  transcriptCourses,
  transcriptEducationSks,
  transcriptGeneralSks,
  transcriptSksTotal,
} from "../data/transcript";
import { useCopy } from "../i18n/useCopy";
import type { UiCopy } from "../i18n/ui";
import { SectionHeading } from "./SectionHeading";

function point(cx: number, cy: number, radius: number, angle: number) {
  const rad = (angle * Math.PI) / 180;
  return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
}

function slicePath(
  cx: number,
  cy: number,
  outer: number,
  inner: number,
  start: number,
  end: number,
) {
  const large = end - start > 180 ? 1 : 0;
  const startOuter = point(cx, cy, outer, start);
  const endOuter = point(cx, cy, outer, end);
  const endInner = point(cx, cy, inner, end);
  const startInner = point(cx, cy, inner, start);
  return [
    `M ${startOuter.x} ${startOuter.y}`,
    `A ${outer} ${outer} 0 ${large} 1 ${endOuter.x} ${endOuter.y}`,
    `L ${endInner.x} ${endInner.y}`,
    `A ${inner} ${inner} 0 ${large} 0 ${startInner.x} ${startInner.y}`,
    "Z",
  ].join(" ");
}

function SksShare({ copy }: { copy: UiCopy["transcript"] }) {
  const groups = [
    { sks: transcriptEducationSks, fill: "#f2c94c", label: copy.educationTag },
    { sks: transcriptComputingSks, fill: "#9db5ad", label: copy.computing },
    { sks: transcriptGeneralSks, fill: "#fff8e8", label: copy.general },
  ];
  const gap = 3;
  let cursor = -90;
  const slices = groups.map((group) => {
    const sweep = (group.sks / transcriptSksTotal) * 360;
    const start = cursor + gap / 2;
    const end = cursor + sweep - gap / 2;
    cursor += sweep;
    return {
      ...group,
      start,
      end,
      mid: (start + end) / 2,
      percent: formatSksShare(group.sks, transcriptSksTotal),
    };
  });
  const cx = 340;
  const cy = 188;
  const outer = 102;
  const inner = 58;

  return (
    <section
      aria-label={copy.shareLabel}
      className="mb-8 rounded-[1.5rem] bg-night-2 px-3 py-6 ring-1 ring-white/5 sm:px-6"
    >
      <svg viewBox="0 0 680 390" className="h-auto w-full" role="img">
        <title>{copy.shareLabel}</title>
        {slices.map((slice) => {
          const shift = point(0, 0, 9, slice.mid);
          const origin = point(cx + shift.x, cy + shift.y, outer + 4, slice.mid);
          const elbow = point(cx + shift.x, cy + shift.y, outer + 42, slice.mid);
          const right = Math.cos((slice.mid * Math.PI) / 180) >= 0;
          const endX = right ? elbow.x + 22 : elbow.x - 22;
          const textX = right ? endX + 8 : endX - 8;
          const anchor = right ? "start" : "end";
          return (
            <g key={slice.label}>
              <path
                d={slicePath(cx + shift.x, cy + shift.y, outer, inner, slice.start, slice.end)}
                fill={slice.fill}
              />
              <polyline
                points={`${origin.x},${origin.y} ${elbow.x},${elbow.y} ${endX},${elbow.y}`}
                fill="none"
                stroke={slice.fill}
                strokeWidth="1.4"
              />
              <rect x={origin.x - 3.5} y={origin.y - 3.5} width="7" height="7" fill={slice.fill} />
              <text
                x={textX}
                y={elbow.y - 6}
                textAnchor={anchor}
                fill={slice.fill}
                fontSize="22"
                fontWeight="800"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {slice.percent}%
              </text>
              <text
                x={textX}
                y={elbow.y + 14}
                textAnchor={anchor}
                fill="#ffffff"
                fontSize="13"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {slice.label}
              </text>
              <text
                x={textX}
                y={elbow.y + 32}
                textAnchor={anchor}
                fill="#9db5ad"
                fontSize="12"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {slice.sks} {copy.sks}
              </text>
            </g>
          );
        })}
        <text
          x={cx}
          y={cy - 4}
          textAnchor="middle"
          fill="#fff8e8"
          fontSize="28"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          {transcriptSksTotal}
        </text>
        <text
          x={cx}
          y={cy + 16}
          textAnchor="middle"
          fill="#9db5ad"
          fontSize="13"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          {copy.sks}
        </text>
      </svg>
    </section>
  );
}

function courseGroup(course: (typeof transcriptCourses)[number]) {
  if ("education" in course && course.education) return "education" as const;
  if ("general" in course && course.general) return "general" as const;
  return "computing" as const;
}

function courseGroups(copy: UiCopy["transcript"]) {
  const styles = {
    education: {
      id: "education",
      label: copy.educationTag,
      text: "text-gold",
      border: "border-gold",
      wash: "bg-gold/[0.06]",
    },
    computing: {
      id: "computing",
      label: copy.computing,
      text: "text-muted",
      border: "border-muted",
      wash: "bg-muted/[0.07]",
    },
    general: {
      id: "general",
      label: copy.general,
      text: "text-cream",
      border: "border-cream",
      wash: "bg-cream/[0.05]",
    },
  } as const;
  const order = ["education", "computing", "general"] as const;

  return order.map((id) => ({
    ...styles[id],
    courses: transcriptCourses.filter((course) => courseGroup(course) === id),
  }));
}

export function TranscriptPage() {
  const { locale, ui, education } = useCopy();
  const copy = ui.transcript;
  const eduLabels = ui.education;

  useEffect(() => {
    const previous = document.title;
    document.title = copy.documentTitle;
    window.scrollTo(0, 0);
    return () => {
      document.title = previous;
    };
  }, [copy.documentTitle]);

  return (
    <main id="transkrip" className="px-5 pb-16 pt-28 lg:px-8 lg:pb-24">
      <div className="mx-auto max-w-3xl">
        <a href="/#education" className="text-sm font-semibold text-gold hover:text-gold-2">
          {copy.back}
        </a>
        <div className="mt-8">
          <SectionHeading kicker={copy.kicker} title={copy.title} highlight={copy.highlight} />
        </div>
        <p className="mx-auto -mt-6 mb-6 max-w-2xl text-center text-sm leading-6 text-muted">
          {education.faculty}
          <span className="mx-2 text-gold">·</span>
          {education.program}
        </p>
        <section
          aria-label={`${eduLabels.gpaLabel}, ${eduLabels.predicateLabel}`}
          className="mb-8 grid gap-4 sm:grid-cols-2"
        >
          <article className="rounded-[1.5rem] bg-night-2 p-6 text-center ring-1 ring-white/5 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              {eduLabels.gpaLabel}
            </p>
            <p className="mt-3 text-4xl font-extrabold tabular-nums text-white md:text-5xl">
              {education.gpa}
            </p>
            <p className="mt-2 text-sm text-muted">
              {transcriptSksTotal} {copy.sks}
            </p>
          </article>
          <article className="rounded-[1.5rem] bg-night-2 p-6 text-center ring-1 ring-white/5 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              {eduLabels.predicateLabel}
            </p>
            <p className="mt-3 text-3xl font-extrabold text-gold md:text-4xl">{education.predicate}</p>
          </article>
        </section>
        <SksShare copy={copy} />
        <div className="overflow-hidden rounded-[1.5rem] bg-night-2 ring-1 ring-white/5">
          <table className="w-full text-left">
            <caption className="sr-only">{copy.caption}</caption>
            <thead className="border-b border-white/10 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              <tr>
                <th scope="col" className="px-4 py-4 font-semibold">
                  {copy.category}
                </th>
                <th scope="col" className="px-4 py-4 font-semibold">
                  {copy.course}
                </th>
                <th scope="col" className="px-4 py-4 text-right font-semibold">
                  {copy.sks}
                </th>
              </tr>
            </thead>
            {courseGroups(copy).map((group) => (
              <tbody key={group.id}>
                {group.courses.map((course, index) => (
                  <tr key={course.name} className={`border-t border-white/10 ${group.wash}`}>
                    {index === 0 ? (
                      <th
                        scope="rowgroup"
                        rowSpan={group.courses.length}
                        className={`w-24 border-l-4 px-3 pt-4 text-center align-top text-[11px] font-extrabold uppercase leading-5 tracking-[0.14em] sm:w-40 sm:text-xs ${group.border} ${group.text}`}
                      >
                        {group.label}
                      </th>
                    ) : null}
                    <td className="px-4 py-3.5 text-sm font-semibold leading-6 text-white">
                      {locale === "en" ? course.nameEn : course.name}
                    </td>
                    <td className={`px-4 py-3.5 text-right text-sm font-bold ${group.text}`}>
                      {course.sks}
                    </td>
                  </tr>
                ))}
              </tbody>
            ))}
            <tfoot>
              <tr className="border-t border-white/15 bg-white/5">
                <th scope="row" colSpan={2} className="px-4 py-4 text-base font-extrabold text-white">
                  {copy.total}
                </th>
                <td className="px-4 py-4 text-right text-base font-extrabold text-white">
                  {transcriptSksTotal} {copy.sks}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </main>
  );
}
