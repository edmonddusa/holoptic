// schema.org structured data (JSON-LD) for one page in one language. The
// build writes it into each pre-rendered page; search engines read it to
// show the company, the site name and breadcrumbs in their results.
//
// One graph per page: the Organization and WebSite (the same on every page,
// linked by @id), this page's WebPage, its breadcrumb trail, and on
// Expertise the four service areas.

import { DICTS, SITE } from "./I18n";
import { LANGUAGES, localize } from "./languages";

const ORG = `${SITE}/#organization`;
const WEBSITE = `${SITE}/#website`;

// Profiles elsewhere that are the same company (a LinkedIn company page,
// Crunchbase and so on). Personal profiles go on FOUNDER instead.
const SAME_AS = [];

// The founder's own profiles: listed in the structured data below and linked
// from the About page.
export const FOUNDER_PROFILES = [
  { name: "LinkedIn", url: "https://www.linkedin.com/in/edmonddusa/" },
  { name: "GitHub", url: "https://github.com/edmonddusa" },
];

const FOUNDER = {
  "@type": "Person",
  "@id": `${SITE}/#founder`,
  name: "Edmond Dusa",
  jobTitle: "Founder",
  worksFor: { "@id": `${SITE}/#organization` },
  sameAs: FOUNDER_PROFILES.map((profile) => profile.url),
};

const PAGE_TYPES = {
  "/": "WebPage",
  "/expertise": "WebPage",
  "/about": "AboutPage",
  "/contact": "ContactPage",
};

const NAV_KEYS = {
  "/expertise": "expertise",
  "/about": "about",
  "/contact": "contact",
};

export function structuredData(lang, basePath, head) {
  const d = DICTS[lang];
  const en = DICTS.en;
  const url = (path) => SITE + localize(lang, path);
  const pageId = `${head.canonical}#webpage`;

  const organization = {
    "@type": "Organization",
    "@id": ORG,
    name: "Holoptic",
    legalName: "Holoptic Kft.",
    url: `${SITE}/`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE}/images/holoptic-logo-512.png`,
      width: 512,
      height: 512,
    },
    image: `${SITE}/images/holoptic-social.png`,
    email: "eddie@holoptic.org",
    description: d.meta.description,
    slogan: d.footer.motto,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Budapest",
      addressCountry: "HU",
    },
    areaServed: "Worldwide",
    // Technology names, so always the English list.
    knowsAbout: en.expertise.groups.flatMap((g) => g.stack),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "eddie@holoptic.org",
      url: url("/contact"),
      availableLanguage: LANGUAGES.map((l) => l.code),
    },
    founder: { "@id": FOUNDER["@id"] },
    ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
  };

  const website = {
    "@type": "WebSite",
    "@id": WEBSITE,
    name: "Holoptic",
    url: `${SITE}/`,
    inLanguage: LANGUAGES.map((l) => l.code),
    publisher: { "@id": ORG },
  };

  const webpage = {
    "@type": PAGE_TYPES[basePath] ?? "WebPage",
    "@id": pageId,
    url: head.canonical,
    name: head.title,
    description: head.description,
    inLanguage: lang,
    isPartOf: { "@id": WEBSITE },
    about: { "@id": ORG },
    primaryImageOfPage: `${SITE}/images/holoptic-social.png`,
  };

  const graph = [organization, FOUNDER, website, webpage];

  // Home > This page, for every page but Home.
  const navKey = NAV_KEYS[basePath];
  if (navKey) {
    const breadcrumb = {
      "@type": "BreadcrumbList",
      "@id": `${head.canonical}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: d.nav.home, item: url("/") },
        {
          "@type": "ListItem",
          position: 2,
          name: d.nav[navKey],
          item: head.canonical,
        },
      ],
    };
    webpage.breadcrumb = { "@id": breadcrumb["@id"] };
    graph.push(breadcrumb);
  }

  // The service areas described on the Expertise page.
  if (basePath === "/expertise") {
    webpage.mainEntity = {
      "@type": "ItemList",
      itemListElement: d.expertise.groups.map((group, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Service",
          name: group.title,
          description: group.desc,
          provider: { "@id": ORG },
          areaServed: "Worldwide",
        },
      })),
    };
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
