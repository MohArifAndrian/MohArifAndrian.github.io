import { useEffect } from "react";
import {
  formatPoints,
  nonAcademicActivities,
  nonAcademicGroupOrder,
  nonAcademicGroupPoints,
  nonAcademicPointsTotal,
  type ActivityGroupId,
} from "../data/nonAcademic";
import { useCopy } from "../i18n/useCopy";
import type { UiCopy } from "../i18n/ui";
import { SectionHeading } from "./SectionHeading";

const groupStyles = {
  organization: {
    text: "text-gold",
    border: "border-gold",
    wash: "bg-gold/[0.06]",
  },
  assistant: {
    text: "text-muted",
    border: "border-muted",
    wash: "bg-muted/[0.07]",
  },
  committee: {
    text: "text-cream",
    border: "border-cream",
    wash: "bg-cream/[0.05]",
  },
  participation: {
    text: "text-gold-2",
    border: "border-gold-2",
    wash: "bg-gold-2/[0.08]",
  },
} as const;

function groupLabel(copy: UiCopy["nonAcademic"], id: ActivityGroupId) {
  return copy[id];
}

function activityGroups(copy: UiCopy["nonAcademic"]) {
  return nonAcademicGroupOrder.map((id) => ({
    id,
    label: groupLabel(copy, id),
    ...groupStyles[id],
    activities: nonAcademicActivities.filter((activity) => activity.group === id),
    points: nonAcademicGroupPoints(id),
  }));
}

export function NonAcademicPage() {
  const { locale, ui, education } = useCopy();
  const copy = ui.nonAcademic;
  const groups = activityGroups(copy);

  useEffect(() => {
    const previous = document.title;
    document.title = copy.documentTitle;
    window.scrollTo(0, 0);
    return () => {
      document.title = previous;
    };
  }, [copy.documentTitle]);

  return (
    <main id="non-akademik" className="px-5 pb-16 pt-28 lg:px-8 lg:pb-24">
      <div className="mx-auto max-w-3xl">
        <a href="/#education" className="text-sm font-semibold text-gold hover:text-gold-2">
          {copy.back}
        </a>
        <div className="mt-8">
          <SectionHeading kicker={copy.kicker} title={copy.title} highlight={copy.highlight} />
        </div>
        <p className="mx-auto -mt-6 mb-8 max-w-2xl text-center text-sm leading-6 text-muted">
          {education.faculty}
          <span className="mx-2 text-gold">·</span>
          {education.program}
        </p>
        <section className="mb-5 grid gap-4 sm:grid-cols-2">
          <article className="rounded-[1.5rem] bg-night-2 p-7 ring-1 ring-white/5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              {copy.total} {copy.points}
            </p>
            <p className="mt-3 text-4xl font-extrabold tabular-nums md:text-5xl">
              {formatPoints(nonAcademicPointsTotal, locale)}
            </p>
          </article>
          <article className="rounded-[1.5rem] bg-night-2 p-7 ring-1 ring-white/5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              {copy.predicateLabel}
            </p>
            <p className="mt-3 text-3xl font-extrabold text-gold md:text-4xl">{copy.predicate}</p>
          </article>
        </section>
        <ul className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {groups.map((group) => (
            <li
              key={group.id}
              className={`rounded-2xl border-l-4 bg-night-2 px-4 py-3 ring-1 ring-white/5 ${group.border}`}
            >
              <p className={`text-[11px] font-extrabold uppercase tracking-[0.12em] ${group.text}`}>
                {group.label}
              </p>
              <p className="mt-1 text-lg font-extrabold tabular-nums">
                {formatPoints(group.points, locale)}
              </p>
            </li>
          ))}
        </ul>
        <div className="overflow-hidden rounded-[1.5rem] bg-night-2 ring-1 ring-white/5">
          <table className="w-full text-left">
            <caption className="sr-only">{copy.caption}</caption>
            <thead className="border-b border-white/10 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              <tr>
                <th scope="col" className="px-4 py-4 font-semibold">
                  {copy.category}
                </th>
                <th scope="col" className="px-4 py-4 font-semibold">
                  {copy.activity}
                </th>
                <th scope="col" className="px-4 py-4 text-right font-semibold">
                  {copy.points}
                </th>
              </tr>
            </thead>
            {groups.map((group) => (
              <tbody key={group.id}>
                {group.activities.map((activity, index) => (
                  <tr key={activity.name} className={`border-t border-white/10 ${group.wash}`}>
                    {index === 0 ? (
                      <th
                        scope="rowgroup"
                        rowSpan={group.activities.length}
                        className={`w-24 border-l-4 px-3 pt-4 text-center align-top text-[11px] font-extrabold uppercase leading-5 tracking-[0.14em] sm:w-44 sm:text-xs ${group.border} ${group.text}`}
                      >
                        {group.label}
                      </th>
                    ) : null}
                    <td className="px-4 py-3.5">
                      <p className="text-sm font-semibold leading-6 text-white">
                        {locale === "en" ? activity.nameEn : activity.name}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-muted">
                        {copy.roles[activity.role]}
                        <span className="mx-1.5 text-gold">·</span>
                        {activity.year}
                        <span className="mx-1.5 text-gold">·</span>
                        {copy.levels[activity.level]}
                      </p>
                    </td>
                    <td
                      className={`px-4 py-3.5 text-right text-sm font-bold tabular-nums ${group.text}`}
                    >
                      {formatPoints(activity.points, locale)}
                    </td>
                  </tr>
                ))}
              </tbody>
            ))}
            <tfoot>
              <tr className="border-t border-white/15 bg-white/5">
                <th scope="row" colSpan={2} className="px-4 py-4 text-base font-extrabold text-white">
                  {copy.total}
                  <span className="mt-1 block text-sm font-semibold text-gold sm:mt-0 sm:ml-3 sm:inline">
                    {copy.predicateLabel} {copy.predicate}
                  </span>
                </th>
                <td className="px-4 py-4 text-right text-base font-extrabold tabular-nums text-white">
                  {formatPoints(nonAcademicPointsTotal, locale)} {copy.points}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </main>
  );
}
