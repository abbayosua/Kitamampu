"use client";

import CategoryIcon from "@/components/atoms/CategoryIcon";
import { cn } from "@/lib/utils";

interface CategoryItemProps {
  name: string;
  isActive?: boolean;
  onClick?: () => void;
  className?: string;
}

export default function CategoryItem({
  name,
  isActive = false,
  onClick,
  className,
}: CategoryItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-1.5 px-2 py-2 rounded-xl transition-all duration-200 min-w-[72px]",
        isActive
          ? "bg-[#eef9fd] shadow-sm"
          : "hover:bg-gray-50",
        className
      )}
    >
      <div
        className={cn(
          "w-12 h-12 rounded-full flex items-center justify-center transition-colors",
          isActive ? "bg-[#00AEF0]/10" : "bg-gray-100"
        )}
      >
        <CategoryIcon category={name} size={22} />
      </div>
      <span
        className={cn(
          "text-[11px] font-medium whitespace-nowrap",
          isActive ? "text-[#00AEF0] font-semibold" : "text-[#666]"
        )}
      >
        {name}
      </span>
    </button>
  );
}
