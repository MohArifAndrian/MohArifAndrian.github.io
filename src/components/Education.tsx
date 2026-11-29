import { BookOpen, GraduationCap } from "lucide-react";
import {
  formatSksShare,
  transcriptComputingSks,
  transcriptEducationSks,
  transcriptGeneralSks,
  transcriptSksTotal,
} from "../data/transcript";
import { useCopy } from "../i18n/useCopy";
import { Reveal } from "./Reveal";

function point(cx: number, cy: number, radius: number, angle: number) {
  const rad = (angle * Math.PI) / 180;
  return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
}

function slicePath(cx: number, cy: number, outer: number, inner: number, start: number, end: number) {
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

function SksMiniChart({
  groups,
  sksLabel,
  label,
}: {
  groups: { name: string; sks: number; fill: string }[];
  sksLabel: string;
  label: string;
}) {
  const gap = 3.5;
  let cursor = -90;
  const slices = groups.map((group) => {
    const sweep = (group.sks / transcriptSksTotal) * 360;
    const start = cursor + gap / 2;
    const end = cursor + sweep - gap / 2;
    cursor += sweep;
    return { ...group, start, end, mid: (start + end) / 2 };
  });

  return (
    <a
      href="/transkrip"
      aria-label={label}
      className="mt-5 flex flex-col gap-3 rounded-2xl border border-white/20 px-4 py-3 transition-colors hover:border-gold/50 sm:flex-row sm:items-center sm:gap-4"
    >
      <svg viewBox="0 0 120 120" className="h-24 w-24 shrink-0 self-center sm:self-auto" role="img">
        <title>{label}</title>
        {slices.map((slice) => {
          const shift = point(0, 0, 3, slice.mid);
          return (
            <path
              key={slice.name}
              d={slicePath(60 + shift.x, 60 + shift.y, 50, 30, slice.start, slice.end)}
              fill={slice.fill}
            />
          );
        })}
        <text
          x="60"
          y="56"
          textAnchor="middle"
          fill="#fff8e8"
          fontSize="16"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          {transcriptSksTotal}
        </text>
        <text
          x="60"
          y="68"
          textAnchor="middle"
          fill="#fff8e8"
          fontSize="8"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          {sksLabel}
        </text>
      </svg>
      <ul className="grid min-w-0 flex-1 grid-cols-3 gap-x-3">
        {groups.map((group) => (
          <li key={group.name} className="min-w-0">
            <p className="flex min-w-0 items-center gap-1.5 text-[11px] font-semibold leading-tight" style={{ color: group.fill }}>
              <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: group.fill }} />
              <span className="min-w-0">{group.name}</span>
            </p>
            <p className="mt-1 pl-3 text-[11px] font-medium leading-tight tabular-nums text-cream">
              {formatSksShare(group.sks, transcriptSksTotal)}% · {group.sks} {sksLabel}
            </p>
          </li>
        ))}
      </ul>
    </a>
  );
}

export function Education() {
  const { ui, education, teaching } = useCopy();
  const chartGroups = [
    { name: ui.transcript.educationTag, sks: transcriptEducationSks, fill: "#f2c94c" },
    { name: ui.transcript.computing, sks: transcriptComputingSks, fill: "#9db5ad" },
    { name: ui.transcript.general, sks: transcriptGeneralSks, fill: "#fff8e8" },
  ];
  const chartLabel = chartGroups
    .map(
      (group) =>
        `${group.name} ${formatSksShare(group.sks, transcriptSksTotal)}% ${group.sks} ${ui.transcript.sks}`,
    )
    .join(", ");

  return (
    <section id="education" className="scroll-mt-24 px-5 py-8 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
        <Reveal className="h-full">
          <article className="h-full rounded-[1.6rem] bg-night-2 p-7 ring-1 ring-white/5">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold text-ink">
              <GraduationCap size={22} strokeWidth={1.8} />
            </span>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              {ui.education.kicker}
            </p>
            <h3 className="mt-2 text-2xl font-extrabold">{education.institution}</h3>
            <p className="mt-2 text-sm text-muted">{education.faculty}</p>
            <p className="mt-1 text-sm">{education.program}</p>
            <p className="mt-4 text-sm font-semibold text-gold">
              {education.years} · {ui.education.gpaLabel} {education.gpa} ({transcriptSksTotal}{" "}
              {ui.transcript.sks}) · {education.predicate}
            </p>
            <SksMiniChart groups={chartGroups} sksLabel={ui.transcript.sks} label={chartLabel} />
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <a
                href="/transkrip"
                className="inline-flex items-center rounded-full border border-gold/40 px-3 py-1.5 text-xs font-bold text-gold transition-colors hover:bg-gold hover:text-ink"
              >
                {ui.education.transcript}
              </a>
              <a
                href="/transkrip-non-akademik"
                className="inline-flex items-center rounded-full border border-gold/40 px-3 py-1.5 text-xs font-bold text-gold transition-colors hover:bg-gold hover:text-ink"
              >
                {ui.education.nonAcademic}
              </a>
            </div>
          </article>
        </Reveal>
        <Reveal className="h-full" delay={80}>
          <article className="h-full rounded-[1.6rem] bg-night-2 p-7 ring-1 ring-white/5">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold text-ink">
              <BookOpen size={22} strokeWidth={1.8} />
            </span>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              {ui.education.teachingKicker}
            </p>
            <h3 className="mt-2 text-2xl font-extrabold">{ui.education.teachingTitle}</h3>
            <p className="mt-4 text-sm leading-7 text-muted">{teaching.intro}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {teaching.courses.map((course) => (
                <li
                  key={course}
                  className="rounded-full border border-gold/40 px-3 py-1.5 text-xs font-semibold text-gold"
                >
                  {course}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-7 text-muted">{teaching.note}</p>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
