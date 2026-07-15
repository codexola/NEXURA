import type { ReactNode } from "react";
import { Reveal } from "./reveal";

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-20 sm:py-24 ${className}`}>
      <div className="container">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "dark",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  tone?: "dark" | "light";
}) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";
  const titleColor = tone === "light" ? "text-white" : "text-slate-900";
  const descColor = tone === "light" ? "text-slate-300" : "text-slate-600";
  return (
    <Reveal className={`max-w-2xl ${alignment}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2
        className={`mt-4 text-3xl font-extrabold sm:text-4xl ${titleColor}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-lg leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
