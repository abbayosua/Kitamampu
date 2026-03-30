"use client";

import { cn } from "@/lib/utils";

interface ImpactStatProps {
  value: string;
  label: string;
  icon: React.ReactNode;
  className?: string;
}

export default function ImpactStat({ value, label, icon, className }: ImpactStatProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-2 p-4 rounded-xl bg-white shadow-sm border border-gray-100",
        className
      )}
    >
      <div className="w-10 h-10 rounded-full bg-[#eef9fd] flex items-center justify-center">
        {icon}
      </div>
      <span className="text-xl md:text-2xl font-bold text-[#00AEF0]">{value}</span>
      <span className="text-xs text-[#666] text-center">{label}</span>
    </div>
  );
}
