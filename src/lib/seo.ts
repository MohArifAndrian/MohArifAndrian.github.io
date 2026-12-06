import { absoluteUrl, siteImageUrl, sitePerson, SITE_ORIGIN } from "../config/site";

export type SeoInput = {
  title: string;
  description: string;
  keywords?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
};

const PERSON_JSON_LD_ID = "maa-person-jsonld";

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  const selector = `meta[${attr}="${key}"]`;
  let element = document.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  let element = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

function upsertRobots(noIndex: boolean) {
  upsertMeta(
    "name",
    "robots",
    noIndex ? "noindex, nofollow" : "index, follow, max-image-preview:large",
  );
}

export function applySeo({
  title,
  description,
  keywords,
  path = "/",
  image,
  noIndex = false,
}: SeoInput) {
  const url = absoluteUrl(path);
  const imageUrl = image ?? siteImageUrl();

  document.title = title;
  upsertMeta("name", "description", description);
  if (keywords) upsertMeta("name", "keywords", keywords);
  upsertMeta("name", "author", sitePerson.name);
  upsertMeta("name", "publisher", sitePerson.name);
  upsertLink("canonical", url);

  upsertMeta("property", "og:type", "website");
  upsertMeta("property", "og:site_name", sitePerson.name);
  upsertMeta("property", "og:title", title);
  upsertMeta("property", "og:description", description);
  upsertMeta("property", "og:url", url);
  upsertMeta("property", "og:image", imageUrl);
  upsertMeta("property", "og:locale", document.documentElement.lang === "en" ? "en_US" : "id_ID");

  upsertMeta("name", "twitter:card", "summary_large_image");
  upsertMeta("name", "twitter:title", title);
  upsertMeta("name", "twitter:description", description);
  upsertMeta("name", "twitter:image", imageUrl);

  upsertRobots(noIndex);
}

export function applyPersonJsonLd() {
  let script = document.getElementById(PERSON_JSON_LD_ID) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement("script");
    script.id = PERSON_JSON_LD_ID;
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }

  const payload = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_ORIGIN}/#website`,
        url: SITE_ORIGIN + "/",
        name: sitePerson.name,
        description: document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content ?? "",
        inLanguage: ["id", "en"],
        publisher: { "@id": `${SITE_ORIGIN}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_ORIGIN}/#person`,
        name: sitePerson.name,
        url: SITE_ORIGIN + "/",
        image: siteImageUrl(),
        jobTitle: sitePerson.jobTitle,
        email: `mailto:${sitePerson.email}`,
        sameAs: sitePerson.sameAs,
      },
    ],
  };

  script.textContent = JSON.stringify(payload);
}

export function removePersonJsonLd() {
  document.getElementById(PERSON_JSON_LD_ID)?.remove();
}

export function applyDocumentLang(locale: "id" | "en") {
  document.documentElement.lang = locale;
}