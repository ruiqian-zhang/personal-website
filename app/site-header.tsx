"use client";

import { useLanguage } from "./language";


import Link from "next/link";
import { usePathname } from "next/navigation";
import { type KeyboardEvent, useEffect, useLayoutEffect, useRef, useState } from "react";
import { SocialIcon } from "./social-icon";
import { MenuLettering } from "./menu-lettering";
import { SearchButton } from "./site-search";

const navigation = [["/", "About"], ["/resume/", "Resume"], ["/projects/", "Projects"]] as const;
const rabbitHoleHref = "/rabbit-hole/";

function MenuIcon() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <path className="menu-icon-line menu-icon-top" d="M4 8h16" />
    <path className="menu-icon-line menu-icon-bottom" d="M4 16h16" />
  </svg>;
}

export function SiteHeader() {
  const { locale, t } = useLanguage();
  const menuColumns = Math.max(...navigation.map(([, label]) => Array.from(t(label)).length));
  const rabbitHoleLabel = t("Rabbit Hole");
  const rabbitHoleRows = locale === "en" ? rabbitHoleLabel.split(" ") : [rabbitHoleLabel];
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    dialogRef.current?.close();
    setMenuOpen(false);
  }

  function keepFocusInside(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    const controls = event.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  function currentSection(href: string): "page" | "location" | undefined {
    const currentPath = pathname.replace(/\/$/, "") || "/";
    const targetPath = href.replace(/\/$/, "") || "/";
    if (currentPath === targetPath) return "page";
    if (targetPath !== "/" && currentPath.startsWith(`${targetPath}/`)) return "location";
  }

  useEffect(() => {
    window.addEventListener("site-search-navigate", closeMenu);
    return () => window.removeEventListener("site-search-navigate", closeMenu);
  }, []);

  // Keep the current page covered until the destination has committed.
  useLayoutEffect(() => { closeMenu(); }, [pathname]);

  function navigateFromMenu(href: string) {
    if ((pathname.replace(/\/$/, "") || "/") === (href.replace(/\/$/, "") || "/")) closeMenu();
  }

  useEffect(() => {
    if (!menuOpen) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const desktop = window.matchMedia("(min-width: 601px)");
    const closeOnDesktop = () => { if (desktop.matches) setMenuOpen(false); };
    const rootOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      dialog.close();
      document.documentElement.style.overflow = rootOverflow;
      document.body.style.overflow = bodyOverflow;
      if (desktop.matches) {
        document.querySelector<HTMLAnchorElement>(".site-header .wordmark")?.focus({ preventScroll: true });
      }
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <Link href="/" className="wordmark" aria-label="Ruiqian Zhang, home">
        <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/icon.svg`} width="40" height="40" alt="" aria-hidden="true" />
      </Link>
      <SearchButton className="mobile-search-trigger" />
      <button ref={toggleRef} type="button" className="menu-toggle" data-open={menuOpen} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-haspopup="dialog" aria-label={t("Open navigation")} onClick={() => setMenuOpen(true)}>
        <MenuIcon />
      </button>
      <div className="header-right">
        <nav aria-label={t("Main navigation")}>
          {navigation.map(([href, label]) => <Link key={href} href={href} aria-current={currentSection(href)}>{t(label)}</Link>)}
          <Link href={rabbitHoleHref} aria-current={currentSection(rabbitHoleHref)}>{rabbitHoleLabel}</Link>
        </nav>
      </div>
      <dialog ref={dialogRef} id="mobile-navigation" className="mobile-menu" aria-label={t("Main navigation")} onKeyDown={keepFocusInside} onCancel={event => { event.preventDefault(); closeMenu(); }} onClose={event => { if (!event.currentTarget.open) setMenuOpen(false); }}>
        <div className="mobile-menu-inner">
          <div className="mobile-menu-header">
            <Link href="/" className="wordmark" aria-label="Ruiqian Zhang, home" onNavigate={() => navigateFromMenu("/")}>
              <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/icon.svg`} width="40" height="40" alt="" aria-hidden="true" />
            </Link>
            <button ref={closeRef} type="button" className="menu-toggle" data-open={menuOpen} aria-label={t("Close navigation")} onClick={closeMenu}>
              <MenuIcon />
            </button>
          </div>
          <nav className="mobile-menu-nav" aria-label={t("Main navigation")}>
            {navigation.map(([href, label], index) => <Link key={href} href={href} aria-label={t(label)} aria-current={currentSection(href)} onNavigate={() => navigateFromMenu(href)}>
              {locale === "th" ? <span className="mobile-menu-thai-title"><span>{t(label)}</span></span> : (
                <MenuLettering
                  label={t(label)}
                  language={locale}
                  columns={menuColumns}
                  corner={index === 0 ? "start" : undefined}
                  showBlankCell={locale === "ja" && label === "Resume"}
                />
              )}
            </Link>)}
            <Link href={rabbitHoleHref} aria-label={rabbitHoleLabel} aria-current={currentSection(rabbitHoleHref)} onNavigate={() => navigateFromMenu(rabbitHoleHref)}>
              {locale === "th" ? <span className="mobile-menu-thai-title"><span>{rabbitHoleLabel}</span></span> : (
                <span className="mobile-menu-words" aria-hidden="true">
                  {rabbitHoleRows.map((row, index) => (
                    <MenuLettering key={row} label={row} language={locale} columns={menuColumns}
                      corner={index === rabbitHoleRows.length - 1 ? "end" : undefined} fadeUpperRight={false} />
                  ))}
                </span>
              )}
            </Link>
          </nav>
          <div className="mobile-menu-footer">
            <nav className="social-links" aria-label={t("Social links")}>
              <a href="mailto:rhema@vt.edu" aria-label="Email rhema@vt.edu" title="Email"><SocialIcon name="email" /></a>
              <a href="https://x.com/rhemazhang" target="_blank" rel="noopener noreferrer" aria-label="Rhema Zhang on X" title="X"><SocialIcon name="x" /></a>
              <a href="https://github.com/ruiqian-zhang" target="_blank" rel="noopener noreferrer" aria-label="Ruiqian Zhang on GitHub" title="GitHub"><SocialIcon name="github" /></a>
              <a href="https://www.linkedin.com/in/ruiqianzhang/" target="_blank" rel="noopener noreferrer" aria-label="Ruiqian Zhang on LinkedIn" title="LinkedIn"><SocialIcon name="linkedin" /></a>
            </nav>
          </div>
        </div>
      </dialog>
    </header>
  );
}
