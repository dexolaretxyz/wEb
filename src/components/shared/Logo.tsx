export default function Logo({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 36"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-7 w-auto ${className}`}
      aria-label="Dexolaret"
      role="img"
    >
      {/* "de" */}
      <text
        x="0"
        y="27"
        fontFamily="Space Grotesk, sans-serif"
        fontWeight="700"
        fontSize="26"
        fill="#39FF14"
      >
        de
      </text>

      {/* × crosshair symbol replacing the x */}
      <g transform="translate(36, 5)">
        {/* Diagonal line top-left to bottom-right */}
        <line
          x1="1" y1="1"
          x2="17" y2="21"
          stroke="#39FF14"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Diagonal line top-right to bottom-left */}
        <line
          x1="17" y1="1"
          x2="1" y2="21"
          stroke="#39FF14"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Small horizontal ticks on the × arms (crosshair detail) */}
        <line
          x1="0" y1="11"
          x2="4" y2="11"
          stroke="#39FF14"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="14" y1="11"
          x2="18" y2="11"
          stroke="#39FF14"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* "olaret" */}
      <text
        x="58"
        y="27"
        fontFamily="Space Grotesk, sans-serif"
        fontWeight="700"
        fontSize="26"
        fill="#39FF14"
      >
        olaret
      </text>
    </svg>
  )
}
