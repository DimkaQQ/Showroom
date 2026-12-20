export function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="18" fill="#111418" />
      <path d="M17 46V29a7.5 7.5 0 0 1 15 0v17M32 29a7.5 7.5 0 0 1 15 0v17" fill="none" stroke="#F5F6F3" strokeWidth="6.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="49.5" cy="14" r="4.2" fill="#2B63D9" />
    </svg>
  );
}
