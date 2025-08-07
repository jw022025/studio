export function Logo() {
  return (
    <svg
      width="190"
      height="50"
      viewBox="0 0 190 50"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-auto"
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00BFFF" />
          <stop offset="100%" stopColor="#1E90FF" />
        </linearGradient>
      </defs>
      <g fontFamily="Roboto, sans-serif">
        <text
          x="5"
          y="40"
          fontSize="40"
          fontWeight="bold"
          fill="url(#logoGradient)"
        >
          ai
        </text>
        <text x="50" y="27" fontSize="28" fontWeight="500" fill="#4169E1">
          genix
        </text>
        <text x="50" y="48" fontSize="16" fontWeight="400" fill="#4682B4">
          Solutions LLC
        </text>
      </g>
    </svg>
  );
}
