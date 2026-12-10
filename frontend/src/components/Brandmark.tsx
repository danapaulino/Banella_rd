export function Brandmark({ compact = false }: { compact?: boolean }) {
  return (
    <span class="brandmark" aria-hidden="true">
      <svg
        class="brandmark-mark"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        stroke-width="1.2"
        stroke-linecap="round"
      >
        <circle cx="24" cy="24" r="22" />
        <path d="M24 36V16" />
        <path d="M24 21c-3-1.5-6-1.5-9 0M24 21c3-1.5 6-1.5 9 0M24 27c-3-1.5-6-1.5-9 0M24 27c3-1.5 6-1.5 9 0M24 33c-3-1.5-6-1.5-9 0M24 33c3-1.5 6-1.5 9 0" />
      </svg>
      {!compact ? <span class="brandmark-word">BANELLA</span> : null}
    </span>
  );
}
