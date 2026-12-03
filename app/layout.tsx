import { Text, LanguageProvider, LanguageSelect } from "./language";
import { SocialIcon } from "./social-icon";
import { FooterLandscape } from "./footer-landscape";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteSearch } from "./site-search";
import { SiteHeader } from "./site-header";
import { ThemeToggle } from "./theme-toggle";
import { PageTransition } from "./page-transition";
import "./globals.css";

const kyoto = localFont({
  src: [
    { path: "./fonts/PPKyoto-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/PPKyoto-RegularItalic.otf", weight: "400", style: "italic" },
  ],
  variable: "--font-kyoto",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: { default: "Ruiqian Zhang · Rhema", template: "%s · Ruiqian Zhang" },
  description: "Rhema is an electrical engineering junior exploring hardware, power electronics, and robotics. Get to know Ruiqian Zhang and their work.",
};

const themeScript = `(function(){var t='system';try{t=localStorage.getItem('rhema-theme')||'system'}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={kyoto.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body><LanguageProvider>
        <a className="skip-link" href="#main"><Text>{"Skip to content"}</Text></a>
        <div className="site-shell">
          <SiteHeader />
          <main id="main"><PageTransition>{children}</PageTransition></main>
        </div>
        <SiteSearch />
        <footer className="site-footer">
          <div className="site-shell footer-composition">
            <FooterLandscape />
            <div className="footer-inner">
              <div className="footer-main">
                <nav className="social-links" aria-label="Social links">
                  <a href="mailto:rhema@vt.edu" aria-label="Email rhema@vt.edu" title="Email">
                    <SocialIcon name="email" />
                  </a>
                  <a href="https://x.com/rhemazhang" target="_blank" rel="noopener noreferrer" aria-label="Rhema Zhang on X" title="X">
                    <SocialIcon name="x" />
                  </a>
                  <a href="https://github.com/ruiqian-zhang" target="_blank" rel="noopener noreferrer" aria-label="Ruiqian Zhang on GitHub" title="GitHub">
                    <SocialIcon name="github" />
                  </a>
                  <a href="https://www.linkedin.com/in/ruiqianzhang/" target="_blank" rel="noopener noreferrer" aria-label="Ruiqian Zhang on LinkedIn" title="LinkedIn">
                    <SocialIcon name="linkedin" />
                  </a>
                </nav>
              </div>
              <div className="footer-meta">
                <div className="footer-preferences"><ThemeToggle /><LanguageSelect /></div>
                <span className="footer-copyright"><Text>© 2027 Ruiqian Zhang</Text></span>
              </div>
            </div>
          </div>
        </footer>
      </LanguageProvider></body>
    </html>
  );
}

