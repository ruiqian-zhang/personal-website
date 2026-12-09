"use client";

import { useEffect, useState } from "react";
import { Text, useLanguage } from "../language";

export type ProjectOutlineItem = readonly [id: string, label: string];

export function ProjectOutline({ items }: { items: readonly ProjectOutlineItem[] }) {
  const { t } = useLanguage();
  const [active, setActive] = useState(items[0][0]);

  useEffect(() => {
    const headings = items.map(([id]) => document.getElementById(id));

    function updateActive() {
      let current = items[0][0];
      for (const heading of headings) {
        if (heading && heading.getBoundingClientRect().top <= 120) current = heading.id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
        current = items[items.length - 1][0];
      }
      setActive(current);
    }

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [items]);

  return (
    <nav className="project-outline" aria-label={t("On this page")}>
      <ul>
        {items.map(([id, label]) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? "location" : undefined}><Text>{label}</Text></a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
