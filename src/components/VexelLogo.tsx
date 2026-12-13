import React from "react";

interface VexelLogoProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

export function VexelLogo({
  size = 28,
  showWordmark = true,
  className = "",
}: VexelLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id="vexel-left"
            x1="4"
            y1="4"
            x2="18"
            y2="28"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
          <linearGradient
            id="vexel-right"
            x1="28"
            y1="4"
            x2="14"
            y2="28"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
        </defs>
        {/* Outer precision frame */}
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="7"
          fill="#0B0F17"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
        />
        {/* Left interlocking V-plane */}
        <path
          d="M7.5 8.5H12.2L16.5 19.6L14.2 24.5L7.5 8.5Z"
          fill="url(#vexel-left)"
        />
        {/* Right interlocking V-plane */}
        <path
          d="M24.5 8.5H19.8L13.5 24.5H17.8L24.5 8.5Z"
          fill="url(#vexel-right)"
        />
        {/* Specular keystone apex */}
        <path
          d="M14.2 24.5L16.5 19.6L17.8 24.5H14.2Z"
          fill="#FFFFFF"
          fillOpacity="0.9"
        />
      </svg>
      {showWordmark && (
        <span className="font-semibold tracking-tight text-white text-base sm:text-[17px]">
          Vexel AI
        </span>
      )}
    </span>
  );
}
