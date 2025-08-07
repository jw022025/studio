import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="224" height="72" viewBox="0 0 224 72" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <defs>
        <linearGradient id="logoIconGradient" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop stopColor="hsl(var(--primary))"/>
          <stop offset="1" stopColor="hsl(var(--accent))"/>
        </linearGradient>
        <linearGradient id="logoTextGradient" x1="0.5" y1="0" x2="0.5" y2="1">
           <stop stopColor="hsl(var(--primary))"/>
           <stop offset="1" stopColor="hsl(var(--accent))"/>
        </linearGradient>
      </defs>
      
      <text 
        x="-2" 
        y="68" 
        fontFamily="'Space Grotesk', sans-serif" 
        fontSize="87.12" 
        fontWeight="bold" 
        fill="url(#logoIconGradient)"
      >
        a
      </text>

      <text 
        x="42" 
        y="68" 
        fontFamily="'Space Grotesk', sans-serif" 
        fontSize="72" 
        fontWeight="bold" 
        fill="url(#logoIconGradient)"
      >
        i
      </text>

      <text 
        x="65" 
        y="42" 
        fontFamily="'Space Grotesk', sans-serif" 
        fontSize="32.813" 
        fontWeight="bold" 
        fill="url(#logoTextGradient)"
      >
        genix
      </text>
      
      <text 
        x="65" 
        y="70.5" 
        fontFamily="'Space Grotesk', sans-serif" 
        fontSize="21.508" 
        fontWeight="bold" 
        fill="url(#logoTextGradient)"
      >
        Solutions
      </text>

    </svg>
  );
}
