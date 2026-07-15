import Link from "next/link";
import { company } from "@/lib/content";

export function Logo({
  className = "",
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  const text = tone === "light" ? "text-white" : "text-slate-900";
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label={`${company.name} home`}
    >
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 shadow-glow">
        <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 blur-md opacity-40 transition-opacity group-hover:opacity-70" />
        <svg viewBox="0 0 24 24" className="relative h-5 w-5 text-white" fill="none">
          <path
            d="M5 19V5l14 14V5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className={`text-lg font-extrabold tracking-tight ${text}`}>
        {company.name}
      </span>
    </Link>
  );
}
