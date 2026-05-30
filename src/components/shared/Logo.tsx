export default function Logo({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 40"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-8 w-auto ${className}`}
      aria-label="Dexolaret"
    >
      <text
        x="0"
        y="30"
        fontFamily="Space Grotesk, sans-serif"
        fontWeight="700"
        fontSize="28"
        fill="#39FF14"
        letterSpacing="-0.5"
      >
        de
      </text>
      {/* Crosshair X symbol */}
      <g transform="translate(52, 8)">
        <line x1="0" y1="0" x2="16" y2="22" stroke="#39FF14" strokeWidth="3" strokeLinecap="round"/>
        <line x1="16" y1="0" x2="0" y2="22" stroke="#39FF14" strokeWidth="3" strokeLinecap="round"/>
      </g>
      <text
        x="72"
        y="30"
        fontFamily="Space Grotesk, sans-serif"
        fontWeight="700"
        fontSize="28"
        fill="#39FF14"
        letterSpacing="-0.5"
      >
        olaret
      </text>
    </svg>
  )
}
