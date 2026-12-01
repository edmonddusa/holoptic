import { createContext, useContext, useEffect, useMemo } from "react";
import { Navigate, useLocation, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import {
  DEFAULT_LANG,
  LANGUAGES,
  isLang,
  localize,
  preferredLanguage,
  stripLang,
} from "./languages";
import en from "./en";
import hu from "./hu";
import sv from "./sv";
import de from "./de";
import fr from "./fr";
import it from "./it";
import es from "./es";

export const SITE = "https://holoptic.org";

// Fill anything a translation leaves out with the English text.
// Arrays merge item by item, so a translation can override just some fields.
function withFallback(base, over) {
  if (over === undefined) return base;
  if (Array.isArray(base))
    return base.map((item, i) => withFallback(item, over?.[i]));
  if (base && typeof base === "object") {
    return Object.fromEntries(
      Object.keys(base).map((k) => [k, withFallback(base[k], over?.[k])]),
    );
  }
  return over;
}

export const DICTS = Object.fromEntries(
  Object.entries({ en, hu, sv, de, fr, it, es }).map(([code, dict]) => [
    code,
    withFallback(en, dict),
  ]),
);

const I18nContext = createContext(null);

export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside a language route");
  return value;
}

// Replaces "{email}" in a translated sentence with a mailto link.
export function withEmail(text, email) {
  const [before, after = ""] = text.split("{email}");
  return (
    <>
      {before}
      <a href={`mailto:${email}`}>{email}</a>
      {after}
    </>
  );
}

// Two-line headings: ["Engineering", "built to endure."], last line optionally in <em>.
export function Lines({ lines, emLast = false }) {
  return lines.map((line, i) => {
    const last = i === lines.length - 1;
    return (
      <span key={line}>
        {last && emLast ? <em>{line}</em> : line}
        {!last && <br />}
      </span>
    );
  });
}

function setMeta(selector, attr, value) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

// The <head> facts for one page: title, description, canonical URL and the
// hreflang alternates. Shared by the browser and the build-time pre-render.
export function pageHead(lang, basePath) {
  const { meta } = DICTS[lang];
  // "/expertise" -> meta.pages.expertise; Home and unknown paths use the
  // site-wide title and description.
  const page = meta.pages[basePath.slice(1)] ?? meta;
  return {
    lang,
    title: page.title,
    description: page.description,
    canonical: SITE + localize(lang, basePath),
    locale: LANGUAGES.find((l) => l.code === lang).locale,
    otherLocales: LANGUAGES.filter((l) => l.code !== lang).map((l) => l.locale),
    alternates: [
      ...LANGUAGES.map((l) => [l.code, SITE + localize(l.code, basePath)]),
      ["x-default", SITE + basePath],
    ],
  };
}

// Keeps <head> in step when the language or page changes in the browser.
// The pre-rendered HTML already carries the same tags for the first page.
function useDocumentLanguage(lang, basePath) {
  useEffect(() => {
    const head = pageHead(lang, basePath);
    document.documentElement.lang = lang;
    document.title = head.title;
    setMeta('meta[name="description"]', "content", head.description);
    setMeta('link[rel="canonical"]', "href", head.canonical);
    setMeta('meta[property="og:url"]', "content", head.canonical);
    setMeta('meta[property="og:locale"]', "content", head.locale);
    setMeta('meta[property="og:title"]', "content", head.title);
    setMeta('meta[property="og:description"]', "content", head.description);
    setMeta('meta[name="twitter:title"]', "content", head.title);
    setMeta('meta[name="twitter:description"]', "content", head.description);

    document
      .querySelectorAll("link[data-hreflang]")
      .forEach((el) => el.remove());
    for (const [code, href] of head.alternates) {
      const link = document.createElement("link");
      link.rel = "alternate";
      link.hreflang = code;
      link.href = href;
      link.dataset.hreflang = "";
      document.head.appendChild(link);
    }
  }, [lang, basePath]);
}

// Search engine and link-preview bots, by user agent.
const CRAWLER =
  /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|quora link preview|outbrain|pinterest|vkshare|w3c_validator|whatsapp|telegram|skype|lighthouse|headless/i;
const isCrawler = () => CRAWLER.test(navigator.userAgent || "");

// Detection runs once per page load, on the first English URL a visitor opens.
let detectionDone = false;

// The language a first visit to this English (unprefixed) URL should switch
// to, or null. Never during the build-time pre-render, which has no visitor,
// and never for crawlers: they must get the page at the URL they asked for.
// main.jsx asks too, to know whether the pre-rendered page can be kept.
export function detectedLanguage(prefix) {
  if (
    detectionDone ||
    prefix !== undefined ||
    typeof window === "undefined" ||
    isCrawler()
  )
    return null;
  const preferred = preferredLanguage();
  return preferred !== DEFAULT_LANG ? preferred : null;
}

// The element for every route: works out the language from the URL prefix,
// redirects where needed, and provides the dictionary to the page.
export function LangLayout() {
  const { lang: prefix } = useParams();
  const { pathname, search, hash } = useLocation();
  const basePath = stripLang(pathname);
  const lang = prefix === undefined ? DEFAULT_LANG : prefix;
  const valid =
    prefix === undefined || (isLang(prefix) && prefix !== DEFAULT_LANG);

  // A visitor arriving on an English URL with a different saved or browser
  // language is sent to that language before anything renders. Only the very
  // first render of the page load checks, so choosing English later sticks.
  const detected = detectedLanguage(prefix);
  useEffect(() => {
    detectionDone = true;
  }, []);

  const dict = DICTS[valid ? lang : DEFAULT_LANG];
  const value = useMemo(
    () => ({ lang, d: dict, en: DICTS.en, lp: (path) => localize(lang, path) }),
    [lang, dict],
  );
  useDocumentLanguage(valid ? lang : DEFAULT_LANG, basePath);

  if (prefix === DEFAULT_LANG) {
    // /en/about -> /about
    return (
      <Navigate
        to={
          stripLang(pathname.replace(/^\/en(?=\/|$)/, "") || "/") +
          search +
          hash
        }
        replace
      />
    );
  }
  if (!valid) return <Navigate to="/" replace />;
  if (detected)
    return (
      <Navigate to={localize(detected, basePath) + search + hash} replace />
    );

  return (
    <I18nContext.Provider value={value}>
      <Layout />
    </I18nContext.Provider>
  );
}
