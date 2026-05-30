export default function Logo({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 40"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-7 w-auto ${className}`}
      aria-label="Dexolaret"
      role="img"
    >
      {/* "de" */}
      <text
        x="0"
        y="30"
        fontFamily="Space Grotesk, sans-serif"
        fontWeight="700"
        fontSize="28"
        fill="#39FF14"
      >
        de
      </text>

      {/* Bowtie × symbol — two triangles meeting at center */}
      <g transform="translate(40, 6)">
        {/* Left triangle — points right */}
        <polygon
          points="0,0 18,12 0,24"
          fill="#39FF14"
        />
        {/* Right triangle — points left */}
        <polygon
          points="20,0 2,12 20,24"
          fill="#39FF14"
        />
      </g>

      {/* "olaret" */}
      <text
        x="64"
        y="30"
        fontFamily="Space Grotesk, sans-serif"
        fontWeight="700"
        fontSize="28"
        fill="#39FF14"
      >
        olaret
      </text>
    </svg>
  )
}
