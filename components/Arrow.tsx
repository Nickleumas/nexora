/**
 * Inline arrow for pill CTAs. CSS (in globals) mirrors it in RTL so the
 * same component works in both directions without prop gymnastics.
 */
export default function Arrow({ size = 14 }: { size?: number }) {
  return (
    <svg
      className="pill-arrow__icon"
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 7h12M8 2l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
