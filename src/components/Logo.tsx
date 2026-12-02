export function Logo({ compact = false, tone = "ink" }: { compact?: boolean; tone?: "ink" | "light" }) {
  const title = tone === "light" ? "text-foam" : "text-ink";
  const meta = tone === "light" ? "text-white/55" : "text-muted";
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect width="36" height="36" rx="10" fill={tone === "light" ? "#fffcf8" : "#1c1714"} />
        <path d="M11 8.5h3.2v19H11z" fill={tone === "light" ? "#1c1714" : "#f4efe8"} />
        <path d="M14.2 16.2 24.8 8.5h4.2L16.8 17.6 29 27.5h-4.3L14.2 19.2v-3z" fill="#c2543a" />
      </svg>
      {compact ? (
        <span className={`display text-[1.35rem] leading-none ${title}`}>Kesar</span>
      ) : (
        <span className="leading-none">
          <span className={`display block text-[1.28rem] ${title}`}>Studio Kesar</span>
          <span className={`mt-1 block text-[0.62rem] uppercase tracking-[0.16em] ${meta}`}>Ahmedabad</span>
        </span>
      )}
    </span>
  );
}
