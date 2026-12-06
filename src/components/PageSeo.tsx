import { useEffect } from "react";
import { applyDocumentLang, applyPersonJsonLd, applySeo, removePersonJsonLd } from "../lib/seo";
import { useCopy } from "../i18n/useCopy";
import { useLanguage } from "../i18n/LanguageProvider";

function pagePath() {
  return window.location.pathname.replace(/\/+$/, "") || "/";
}

export function PageSeo() {
  const { locale } = useLanguage();
  const { ui } = useCopy();
  const path = pagePath();

  useEffect(() => {
    applyDocumentLang(locale);

    if (path === "/transkrip") {
      removePersonJsonLd();
      applySeo({
        title: ui.transcript.documentTitle,
        description: ui.transcript.metaDescription,
        path: "/transkrip",
      });
      return;
    }

    if (path === "/transkrip-non-akademik") {
      removePersonJsonLd();
      applySeo({
        title: ui.nonAcademic.documentTitle,
        description: ui.nonAcademic.metaDescription,
        path: "/transkrip-non-akademik",
      });
      return;
    }

    applySeo({
      title: ui.documentTitle,
      description: ui.metaDescription,
      path: "/",
    });
    applyPersonJsonLd();
  }, [locale, path, ui]);

  return null;
}