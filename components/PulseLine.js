// A thin, single heartbeat trace. Used as the med-tech motif on the GhostMedic
// placeholder card and as one section divider. Decorative only.
export default function PulseLine({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 600 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0 40 H210 l14 -26 l16 52 l14 -40 l12 22 H320 l10 -10 H600"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
