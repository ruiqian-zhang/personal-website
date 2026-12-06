"use client";

import Link from "next/link";
import { useLanguage } from "./language";

export function ArticleNavigation({ label, back, next }: {
  label: string;
  back: { href: string; label: string };
  next?: { href: string; label: string; title: string };
}) {
  const { t } = useLanguage();

  return (
    <nav className="project-navigation" aria-label={t(label)}>
      <Link className="project-back" href={back.href}><span>{t(back.label)}</span></Link>
      {next && (
        <Link className="project-next" href={next.href} aria-label={`${t(next.label)}: ${t(next.title)}`}>
          <span>{t(next.title)}</span>
        </Link>
      )}
    </nav>
  );
}
