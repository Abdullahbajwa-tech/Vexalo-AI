import React from "react";
import Image from "next/image";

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
      <Image
        src="/vexalo-logo.jpg"
        alt="Vexalo AI Logo"
        width={size}
        height={size}
        className="shrink-0 rounded-md object-cover"
        priority
      />
      {showWordmark && (
        <span className="font-semibold tracking-tight text-white text-base sm:text-[17px]">
          Vexalo AI
        </span>
      )}
    </span>
  );
}
