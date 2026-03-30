"use client";

import Image from "next/image";
import ProgressBar from "@/components/atoms/ProgressBar";
import VerifiedBadge from "@/components/atoms/VerifiedBadge";
import DonationBadge from "@/components/atoms/DonationBadge";

export interface CampaignCardVerticalData {
  id: string;
  title: string;
  organizerName: string;
  organizerType: "org" | "user";
  imageSrc: string;
  amountCollected: string;
  amountLabel: string;
  targetAmount: string;
  daysLeft?: number;
  daysLabel?: string;
  progressPercentage: number;
  progressColor?: "primary" | "pink" | "orange";
  badge?: {
    label: string;
    variant: "recommendation" | "urgent" | "trending" | "new";
  };
  donorsCount?: number;
}

interface CampaignCardVerticalProps {
  campaign: CampaignCardVerticalData;
  className?: string;
}

export default function CampaignCardVertical({
  campaign,
  className = "",
}: CampaignCardVerticalProps) {
  return (
    <a
      href={`/campaign/${campaign.id}`}
      className={`group block bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300 no-underline text-[#404040] ${className}`}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          alt={campaign.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          src={campaign.imageSrc}
        />
        {campaign.badge && (
          <div className="absolute top-3 left-3">
            <DonationBadge label={campaign.badge.label} variant={campaign.badge.variant} />
          </div>
        )}
        {campaign.daysLeft !== undefined && (
          <div className="absolute top-3 right-3 bg-black/60 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
            {campaign.daysLeft} hari lagi
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3 md:p-4">
        <h3 className="text-sm font-semibold text-[#404040] line-clamp-2 mb-2 leading-snug">
          {campaign.title}
        </h3>
        <div className="flex items-center text-xs text-[rgba(0,0,0,0.7)] mb-3">
          <span className="overflow-hidden text-ellipsis whitespace-nowrap">
            {campaign.organizerName}
          </span>
          <VerifiedBadge type={campaign.organizerType} />
        </div>
        <ProgressBar
          percentage={campaign.progressPercentage}
          color={campaign.progressColor || "primary"}
          className="mb-2"
        />
        <div className="flex items-end justify-between">
          <div>
            <span className="text-[10px] text-[#999]">{campaign.amountLabel}</span>
            <div className="text-sm font-bold text-[#404040]">{campaign.amountCollected}</div>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-[#999]">Target</span>
            <div className="text-xs font-medium text-[#666]">{campaign.targetAmount}</div>
          </div>
        </div>
      </div>
    </a>
  );
}
