import { studio } from "@/data/site";

export function Logo({ compact = false, tone = "ink" }: { compact?: boolean; tone?: "ink" | "light" }) {
  const title = tone === "light" ? "text-foam" : "text-ink";
  const meta = tone === "light" ? "text-white/55" : "text-muted";
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect width="36" height="36" rx="10" fill={tone === "light" ? "#fffcf8" : "#1c1714"} />
        <path d="M8.5 8.5h11v2.8h-7.8v4.2h6.8v2.8h-6.8v7.2H8.5z" fill={tone === "light" ? "#1c1714" : "#f4efe8"} />
        <path d="M21.5 8.5h3.1v14h5v3h-8.1z" fill="#c2543a" />
      </svg>
      {compact ? (
        <span className={`display text-[1.35rem] leading-none ${title}`}>{studio.shortName}</span>
      ) : (
        <span className="leading-none">
          <span className={`display block text-[1.28rem] ${title}`}>{studio.name}</span>
          <span className={`mt-1 block text-[0.62rem] uppercase tracking-[0.16em] ${meta}`}>Ahmedabad</span>
        </span>
      )}
    </span>
  );
}
