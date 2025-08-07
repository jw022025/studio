export function Logo() {
  return (
    <svg
      width="150"
      height="40"
      viewBox="0 0 190 50"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto"
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: '#00BFFF', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#1E90FF', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <g fontFamily="Roboto, sans-serif" fontWeight="bold">
        <text
          x="5"
          y="35"
          fontSize="40"
          fill="url(#logoGradient)"
        >
          ai
        </text>
        <text x="50" y="27" fontSize="28" fill="#4169E1">
          genix
        </text>
        <text x="50" y="48" fontSize="16" fill="#4682B4" fontWeight="normal">
          Solutions LLC
        </text>
      </g>
    </svg>
  );
}
