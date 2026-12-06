export const SITE_ORIGIN = "https://moharifandrian.github.io";

export const sitePerson = {
  name: "Moh. Arif Andrian",
  email: "moharifandrian@gmail.com",
  jobTitle: "Software Engineer",
  imagePath: "/pas-foto.webp",
  sameAs: [
    "https://github.com/MohArifAndrian/",
    "https://linkedin.com/in/moh-arif-andrian",
    "https://moharifandrian.blogspot.com",
  ],
} as const;

export function absoluteUrl(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_ORIGIN}${normalized === "/" ? "/" : normalized}`;
}

export function siteImageUrl() {
  return absoluteUrl(sitePerson.imagePath);
}