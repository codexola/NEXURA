"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { projects, type Project } from "@/lib/content";

const categories: (Project["category"] | "All")[] = [
  "All",
  "AI",
  "SaaS",
  "Mobile",
  "Cloud",
  "Web",
];

export function PortfolioGrid() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");

  const filtered = useMemo(
    () =>
      active === "All"
        ? projects
        : projects.filter((p) => p.category === active),
    [active]
  );

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              active === c
                ? "bg-brand-600 text-white shadow-soft"
                : "border border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-700"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <article
            key={p.title}
            className="group card card-hover flex h-full flex-col overflow-hidden p-0"
          >
            <div className="relative h-52 overflow-hidden">
              <Image
                src={p.image}
                alt={p.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-700 backdrop-blur">
                {p.category}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                {p.client}
              </p>
              <h3 className="mt-1 text-lg font-bold text-slate-900">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {p.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.results.map((r) => (
                  <span
                    key={r}
                    className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700"
                  >
                    {r}
                  </span>
                ))}
              </div>
              <div className="mt-auto pt-4">
                <div className="flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                  {p.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
