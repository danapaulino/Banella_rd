import type { Tint } from "../types";

const TINTS: Record<Tint, { bg: string; body: string; score: string }> = {
  sage: { bg: "#e9ede4", body: "#c0cbb4", score: "#697a58" },
  wheat: { bg: "#f5ecdc", body: "#e2cba6", score: "#b58b62" },
  rye: { bg: "#eee8df", body: "#cdbda8", score: "#6d7467" },
  cocoa: { bg: "#f2e5da", body: "#c9a58b", score: "#6b4a34" },
};

export function Artwork({ tint, label }: { tint: Tint; label: string }) {
  const colors = TINTS[tint];
  return (
    <div
      class="artwork"
      style={{ background: colors.bg }}
      role="img"
      aria-label={label}
    >
      <svg viewBox="0 0 240 170" aria-hidden="true">
        <ellipse cx="120" cy="132" rx="80" ry="11" fill="rgba(48,53,45,0.08)" />
        <path
          d="M48 118c0-30 14-58 34-66 9-4 16-4 25 0 20 8 34 36 34 66 0 9-6 15-15 15H63c-9 0-15-6-15-15Z"
          fill={colors.body}
        />
        <path
          d="M48 118c0-30 14-58 34-66 9-4 16-4 25 0 20 8 34 36 34 66 0 9-6 15-15 15H63c-9 0-15-6-15-15Z"
          fill="none"
          stroke={colors.score}
          stroke-width="1.4"
          opacity="0.55"
        />
        <path
          d="M86 82c10-11 58-11 68 0M92 66c7-7 49-7 56 0M100 50c4-4 36-4 40 0"
          fill="none"
          stroke={colors.score}
          stroke-width="1.2"
          stroke-linecap="round"
          opacity="0.7"
        />
      </svg>
    </div>
  );
}
