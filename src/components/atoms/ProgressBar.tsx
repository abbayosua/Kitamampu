"use client";

import { cn } from "@/lib/utils";

interface ProgressBarProps {
  percentage: number;
  color?: "primary" | "pink" | "orange";
  className?: string;
}

const colorMap = {
  primary: "bg-[#00AEF0]",
  pink: "bg-[#E91E63]",
  orange: "bg-[#FF7041]",
};

export default function ProgressBar({
  percentage,
  color = "primary",
  className,
}: ProgressBarProps) {
  const clampedPercentage = Math.min(Math.max(percentage, 0), 100);

  return (
    <div
      className={cn("h-[6px] rounded-full bg-[#e8e8e8] overflow-hidden", className)}
      data-testid="progressBar"
    >
      <div
        className={cn(
          "h-full rounded-full transition-all duration-500 ease-out",
          colorMap[color]
        )}
        style={{ width: `${clampedPercentage}%` }}
        data-testid="progressBarFiller"
      />
    </div>
  );
}
