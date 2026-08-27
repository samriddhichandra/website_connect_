interface BrandLogoProps {
  className?: string;
}

export default function BrandLogo({ className = "" }: BrandLogoProps) {
  return (
    <svg
      aria-label="Message Tweet Solutions"
      className={className}
      fill="none"
      role="img"
      viewBox="0 0 44 44"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="brand-logo-gradient" x1="7" x2="37" y1="6" y2="38">
          <stop stopColor="#6D5DFB" />
          <stop offset="1" stopColor="#14B8A6" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill="url(#brand-logo-gradient)" />
      <path
        d="M11 25.5C11 18.6 16.2 14 22.2 14c6.5 0 10.8 4.8 10.8 10.6 0 6.1-4.8 10.4-10.9 10.4-1.5 0-3-.3-4.3-.9L12 36l1.8-5.2A10.3 10.3 0 0 1 11 25.5Z"
        fill="white"
        fillOpacity=".96"
      />
      <path
        d="m18.1 25.5 3 3 5.7-6.2"
        stroke="#5646E8"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.6"
      />
      <circle cx="30.5" cy="13.5" fill="#FDE68A" r="3.5" />
    </svg>
  );
}
