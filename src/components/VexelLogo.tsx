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
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id="vexel-blade-left"
            x1="4"
            y1="5"
            x2="20"
            y2="31"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>
          <linearGradient
            id="vexel-blade-right"
            x1="32"
            y1="5"
            x2="16"
            y2="31"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <linearGradient
            id="vexel-core"
            x1="18"
            y1="14"
            x2="18"
            y2="31"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
        </defs>

        {/* Left primary geometric wing */}
        <path
          d="M3.5 6.5H10.2L17.9 24.4L14.6 30.5L3.5 6.5Z"
          fill="url(#vexel-blade-left)"
        />

        {/* Right interlocking geometric wing */}
        <path
          d="M32.5 6.5H25.8L16.1 28.8L18.2 31.5L32.5 6.5Z"
          fill="url(#vexel-blade-right)"
        />

        {/* Precision interlocking inner facet */}
        <path
          d="M14.2 6.5H19.4L21.9 12.6L17.9 21.8L14.2 6.5Z"
          fill="url(#vexel-core)"
          fillOpacity="0.92"
        />
      </svg>
      {showWordmark && (
        <span className="font-semibold tracking-tight text-white text-base sm:text-[17px]">
          Vexalo AI
        </span>
      )}
    </span>
  );
}
