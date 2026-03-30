"use client";

import { AlertTriangle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface UrgentBannerProps {
  title: string;
  description: string;
  totalCampaigns: number;
  onCtaClick?: () => void;
  className?: string;
}

export default function UrgentBanner({
  title,
  description,
  totalCampaigns,
  onCtaClick,
  className = "",
}: UrgentBannerProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#FF5252] to-[#FF7043] p-5 md:p-6 ${className}`}
    >
      <div className="relative z-10 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-0.5">
            <AlertTriangle className="text-white" size={20} />
          </div>
          <div>
            <h3 className="text-white text-base md:text-lg font-bold mb-1">{title}</h3>
            <p className="text-white/80 text-xs md:text-sm mb-1">{description}</p>
            <div className="flex items-center gap-1 text-white/70 text-xs">
              <Clock size={12} />
              <span>{totalCampaigns} campaign membutuhkan bantuanmu</span>
            </div>
          </div>
        </div>
        <Button
          onClick={onCtaClick}
          className="bg-white text-[#FF5252] hover:bg-white/90 rounded-full px-5 py-2 text-sm font-semibold flex-shrink-0"
        >
          Lihat Semua
        </Button>
      </div>

      {/* Background decoration */}
      <div className="absolute -right-6 -top-6 w-32 h-32 rounded-full bg-white/10" />
      <div className="absolute -right-2 -bottom-8 w-24 h-24 rounded-full bg-white/5" />
    </div>
  );
}
