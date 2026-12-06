import { useCopy } from "../i18n/useCopy";

export const EXTERNAL_LINK_REL = "noopener noreferrer";

/** Screen-reader hint for `target="_blank"` links (WCAG 3.2.5 / best practice). */
export function OpensInNewTab() {
  const { ui } = useCopy();
  return <span className="sr-only">{ui.a11y.opensInNewTab}</span>;
}