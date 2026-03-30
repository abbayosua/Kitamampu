"use client";

import { cn } from "@/lib/utils";

interface DonationBadgeProps {
  label: string;
  variant?: "recommendation" | "urgent" | "trending" | "new";
  className?: string;
}

const variantStyles = {
  recommendation: "bg-gradient-to-b from-[#FF9566] to-[#FF7041] text-white",
  urgent: "bg-gradient-to-b from-[#FF5252] to-[#D32F2F] text-white",
  trending: "bg-gradient-to-b from-[#AB47BC] to-[#7B1FA2] text-white",
  new: "bg-gradient-to-b from-[#66BB6A] to-[#43A047] text-white",
};

export default function DonationBadge({
  label,
  variant = "recommendation",
  className,
}: DonationBadgeProps) {
  return (
    <span
      className={cn(
        "inline-block w-fit rounded px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
        variantStyles[variant],
        className
      )}
    >
      {label}
    </span>
  );
}
