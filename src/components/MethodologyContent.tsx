"use client";

import { useLanguage } from "./LanguageProvider";
import { ACTIVITY_COMMON } from "@/lib/i18n/content/activity-common";
import { METHODOLOGY } from "@/lib/i18n/content/methodology";

export default function MethodologyContent() {
  const { locale } = useLanguage();
  const c = METHODOLOGY[locale];

  return (
    <main className="bg-surface text-fg container-page pt-10 sm:pt-16 pb-24">
      <article className="max-w-3xl">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold mb-8">
          {c.h1}
        </h1>

        <p className="text-fg/80 text-lg leading-relaxed mb-10">{c.intro}</p>

        {c.sections.map((s) => (
          <section key={s.heading} className="mb-10">
            <h2 className="font-display text-2xl font-semibold mb-4">
              {s.heading}
            </h2>
            <div className="space-y-3 text-fg/80 leading-relaxed">
              {s.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>
        ))}

        <section className="mb-10">
          <h2 className="font-display text-2xl font-semibold mb-4">
            {c.assumptions.heading}
          </h2>
          <ul className="list-disc list-inside text-fg/80 leading-relaxed space-y-2 ml-2">
            {c.assumptions.body.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-2xl font-semibold mb-4">
            {ACTIVITY_COMMON[locale].sources}
          </h2>
          <ul className="list-none text-fg/80 leading-relaxed space-y-3 ml-2">
            {c.sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-text hover:underline font-semibold"
                >
                  {s.title}
                </a>
                <span className="text-fg-muted"> — {s.note}</span>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
