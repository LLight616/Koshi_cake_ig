export function WavyUnderline({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d="M3 9.5C28 3.5 52 12.5 82 6.5C112 0.5 138 11.5 168 6C190 2.2 204 8.5 217 5.5"
        stroke="#EFD050"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
