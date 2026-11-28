interface BrandLogoProps {
  inverted?: boolean;
}

export function BrandLogo({ inverted = false }: BrandLogoProps) {
  const strokeColor = inverted ? '#F8F8F3' : '#214E3D';
  const textColor = inverted ? 'text-[#F8F8F3]' : 'text-[#252A27]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          cx="14"
          cy="14"
          r="11"
          stroke={strokeColor}
          strokeWidth="2"
          strokeDasharray="48 16"
          strokeLinecap="round"
        />
        <path
          d="M14 9.5V18.5M9.5 14H18.5"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className={`font-display text-lg font-bold tracking-tight ${textColor}`}>
        MediCycle
      </span>
    </span>
  );
}
