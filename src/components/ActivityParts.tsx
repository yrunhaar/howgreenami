import type { ReactNode } from "react";

/** Shared layout pieces for the five activity pages (editorial template). */
export function ActivityPage({ h1, intro, children }: Readonly<{ h1: string; intro: string; children: ReactNode }>) {
  return (
    <main className="bg-surface text-fg container-page pt-10 sm:pt-16 pb-24">
      <article className="max-w-3xl">
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-balance mb-6">{h1}</h1>
        <p className="text-fg/80 text-lg leading-relaxed mb-12">{intro}</p>
        {children}
      </article>
    </main>
  );
}

export function Sec({ h2, children }: Readonly<{ h2: string; children: ReactNode }>) {
  return (
    <section className="mb-12">
      <h2 className="font-display text-2xl font-semibold mb-4">{h2}</h2>
      {children}
    </section>
  );
}

export function P({ children }: Readonly<{ children: ReactNode }>) {
  return <p className="text-fg/80 leading-relaxed mb-4">{children}</p>;
}

export function Bullets({ items }: Readonly<{ items: readonly (readonly [string, string])[] }>) {
  return (
    <ul className="list-disc list-inside text-fg/80 leading-relaxed space-y-2 ml-2">
      {items.map(([lead, body]) => (
        <li key={lead}>
          <strong className="text-fg">{lead}</strong> {body}
        </li>
      ))}
    </ul>
  );
}

export function TableCard({ heads, children }: Readonly<{ heads: readonly string[]; children: ReactNode }>) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-hairline bg-surface-raised shadow-card">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-fg-muted text-xs uppercase tracking-wider text-left border-b border-hairline">
            {heads.map((h, i) => (
              <th key={h} scope="col" className={`py-3 px-4 ${i > 0 ? "text-right" : ""}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function Bar({ pct }: Readonly<{ pct: number }>) {
  return (
    <div className="h-2 rounded-full bg-surface-sunken" aria-hidden="true">
      <div className="h-2 rounded-full bg-accent" style={{ width: `${Math.max(2, pct)}%` }} />
    </div>
  );
}

export function SourceList({ items }: Readonly<{ items: readonly { href: string; label: string; note: string }[] }>) {
  return (
    <ul className="list-disc list-inside text-fg/80 leading-relaxed space-y-2 ml-2">
      {items.map((s) => (
        <li key={s.href}>
          <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-accent-text hover:underline">
            {s.label}
          </a>{" "}
          — {s.note}
        </li>
      ))}
    </ul>
  );
}
