"use client";

import { useLanguage } from "../language";

export function ResumeContent({ resumeUrl, previewUrl }: { resumeUrl: string; previewUrl: string }) {
  const { t } = useLanguage();
  const openLabel = t("Open PDF (opens in a new tab)");

  return (
    <article className="resume-page">
      <header className="resume-header">
        <h1>{t("Resume")}</h1>
        <div className="resume-actions">
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer" aria-label={openLabel}>{t("Open PDF")}</a>
          <a href={resumeUrl} download="Ruiqian_Zhang_Resume.pdf">{t("Download")}</a>
        </div>
      </header>
      <a className="resume-mobile-preview" href={resumeUrl} target="_blank" rel="noopener noreferrer" aria-label={openLabel}>
        <img src={previewUrl} width="1391" height="1800" alt={t("Full-page résumé preview")} />
      </a>
      <object
        className="resume-preview"
        data={resumeUrl + "#view=FitH&pagemode=none"}
        type="application/pdf"
        aria-label={t("Résumé PDF preview")}
      >
        <p>{t("Your browser can’t display the preview.")} <a href={resumeUrl}>{t("Open PDF")}</a></p>
      </object>
    </article>
  );
}
