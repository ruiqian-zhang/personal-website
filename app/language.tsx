"use client";

import { Children, createContext, isValidElement, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Image, { type ImageProps } from "next/image";
import messages from "./translations.json";

const languages = { en: "English", "zh-Hans": "简体中文", "zh-Hant": "繁體中文", ja: "日本語", ko: "한국어", th: "ไทย" };
type Locale = keyof typeof languages;
const languageOrder = Object.keys(languages) as Locale[];
const Language = createContext({ locale: "en" as Locale, choose: (_locale: Locale, _anchor: HTMLElement) => {} });
const catalog: Record<string, string[]> = messages;

export function translate(value: string, locale: Locale) {
  return catalog[value]?.[languageOrder.indexOf(locale) - 1] ?? value;
}
export function useLanguage() {
  const { locale } = useContext(Language);
  return { locale, t: (value: string) => translate(value, locale) };
}
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");
  const path = usePathname();
  const scrollAnchor = useRef<{ element: HTMLElement; top: number } | null>(null);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("rhema-language");
      if (languageOrder.includes(saved as Locale)) setLocale(saved as Locale);
    } catch { /* Use English when storage is unavailable. */ }
  }, []);
  useLayoutEffect(() => {
    document.documentElement.lang = locale;

    const anchor = scrollAnchor.current;
    scrollAnchor.current = null;
    if (anchor?.element.isConnected && anchor.element.getClientRects().length) {
      const offset = anchor.element.getBoundingClientRect().top - anchor.top;
      window.scrollBy({ top: offset, behavior: "instant" });
    }
    const heading = document.querySelector("main h1");
    if (heading && path !== "/") {
      const name = heading.textContent?.trim();
      if (name) document.title = name + " · Ruiqian Zhang";
    }
  }, [locale, path]);
  function choose(next: Locale, element: HTMLElement) {
    if (next === locale) return;
    scrollAnchor.current = { element, top: element.getBoundingClientRect().top };
    setLocale(next);
    try { localStorage.setItem("rhema-language", next); } catch { /* The selection still applies to this visit. */ }
  }
  return <Language.Provider value={{ locale, choose }}>{children}</Language.Provider>;
}
export function LanguageSelect() {
  const { locale, choose } = useContext(Language);
  const [open, setOpen] = useState(false);
  const [openBelow, setOpenBelow] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const label = translate("Language", locale);
  const globe = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg>;
  const chevron = <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" aria-hidden="true"><path d="m2 4 4 4 4-4"/></svg>;

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !menu.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  function closeMenu() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <label className="language-select">
        {globe}
        <select aria-label={label} value={locale} onChange={event => choose(event.currentTarget.value as Locale, event.currentTarget)}>
          {languageOrder.map(code => <option key={code} value={code} lang={code}>{languages[code]}</option>)}
        </select>
      </label>
      <div className="language-menu" ref={menu} data-below={openBelow}
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
        onKeyDown={event => {
          if (event.key === "Escape" && open) {
            event.preventDefault();
            closeMenu();
          }
        }}
      >
        <button className="language-menu-trigger" type="button" ref={trigger} aria-label={label + ": " + languages[locale]}
          aria-expanded={open} aria-controls="desktop-language-options" onClick={event => {
            const bounds = event.currentTarget.getBoundingClientRect();
            setOpenBelow(bounds.top < Math.min(232, window.innerHeight * 0.55) && window.innerHeight - bounds.bottom > bounds.top);
            setOpen(!open);
          }}
        >
          {globe}<span lang={locale}>{languages[locale]}</span>{chevron}
        </button>
        <ul className="language-menu-options" id="desktop-language-options" aria-label={label} hidden={!open}>
          {languageOrder.map(code => (
            <li key={code}>
              <button type="button" lang={code} aria-current={code === locale ? "true" : undefined} onClick={() => {
                if (trigger.current) choose(code, trigger.current);
                closeMenu();
              }}>
                {languages[code]}
                {code === locale && <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m3 8 3 3 7-7"/></svg>}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
export function Text({ children }: { children: string }) {
  return useLanguage().t(children);
}
export function LinkedText({ id, children }: { id: string; children: ReactNode }) {
  const { locale, t } = useLanguage();
  if (locale === "en") return children;
  const [before, after] = t(id).split("{link}");
  return <>{before}{Children.toArray(children).find(isValidElement)}{after}</>;
}
export function LocalDate({ date, label, shortMonth = false, compactChinese = false }: {
  date: string;
  label: string;
  shortMonth?: boolean;
  compactChinese?: boolean;
}) {
  const { locale } = useLanguage();
  if (compactChinese && locale.startsWith("zh-")) {
    return <time dateTime={date}>{date.replaceAll("-", ".")}</time>;
  }
  const formatted = locale === "en" ? label : new Intl.DateTimeFormat(locale, {
    year: "numeric", month: shortMonth || locale === "th" ? "short" : "long", ...(date.length > 7 ? { day: "numeric" as const } : {}), timeZone: "UTC", calendar: locale === "th" ? "buddhist" : "gregory"
  }).format(new Date(date));
  return <time dateTime={date}>{formatted}</time>;
}
export function FigureImage(props: ImageProps) {
  return <Image {...props} alt={useLanguage().t(props.alt)} />;
}
export function LocalImage(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  return <img {...props} alt={useLanguage().t(props.alt ?? "")} />;
}
export function LocalFrame(props: React.IframeHTMLAttributes<HTMLIFrameElement>) {
  return <iframe {...props} title={useLanguage().t(props.title ?? "")} />;
}
const searchKeys = Object.keys(catalog).filter(key => !catalog[key][0].includes("{link}")).sort((a, b) => b.length - a.length);
export function localizeSearchText(value: string, locale: Locale) {
  let text = value;
  for (const key of searchKeys) {
    if (text.includes(key)) text = text.split(key).join(translate(key, locale));
  }
  return text;
}
