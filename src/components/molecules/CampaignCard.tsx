"use client";

import Image from "next/image";
import ProgressBar from "@/components/atoms/ProgressBar";
import VerifiedBadge from "@/components/atoms/VerifiedBadge";
import DonationBadge from "@/components/atoms/DonationBadge";

export interface CampaignCardData {
  id: string;
  title: string;
  organizerName: string;
  organizerType: "org" | "user";
  imageSrc: string;
  amountCollected: string;
  amountLabel: string;
  daysLeft?: number;
  daysLabel?: string;
  progressPercentage: number;
  progressColor?: "primary" | "pink" | "orange";
  badge?: {
    label: string;
    variant: "recommendation" | "urgent" | "trending" | "new";
  };
  isFeatured?: boolean;
}

interface CampaignCardProps {
  campaign: CampaignCardData;
  className?: string;
}

function formatRupiah(amount: string): string {
  return amount;
}

export default function CampaignCard({ campaign, className = "" }: CampaignCardProps) {
  return (
    <a
      href={`/campaign/${campaign.id}`}
      className={`text-[#404040] no-underline inline-block w-full ${
        campaign.isFeatured ? "bg-[#eef9fd] px-4" : "px-4"
      } ${className}`}
    >
      <div
        className={`flex items-center leading-[1.25] ${
          campaign.isFeatured ? "bg-[#eef9fd]" : "bg-white"
        }`}
      >
        {/* Image */}
        <figure className="m-0 mr-5 flex aspect-[16/9] h-fit flex-1 items-center justify-center overflow-hidden">
          <Image
            alt={campaign.title}
            width={256}
            height={144}
            className="h-full w-full rounded-lg object-cover transition-transform duration-300 hover:scale-105"
            src={campaign.imageSrc}
          />
        </figure>

        {/* Info */}
        <div className="flex max-w-[45%] flex-1 flex-col justify-between">
          {/* Badge */}
          {campaign.badge && (
            <DonationBadge
              label={campaign.badge.label}
              variant={campaign.badge.variant}
              className="mb-1"
            />
          )}

          {/* Title */}
          <h3 className="overflow-hidden break-words text-sm font-semibold text-[#404040] line-clamp-2 m-0 p-0">
            {campaign.title}
          </h3>

          {/* Organizer */}
          <div className="flex items-center text-xs text-[rgba(0,0,0,0.9)]">
            <span className="overflow-hidden text-ellipsis whitespace-nowrap">
              {campaign.organizerName}
            </span>
            <VerifiedBadge type={campaign.organizerType} />
          </div>

          {/* Progress Bar */}
          <ProgressBar
            percentage={campaign.progressPercentage}
            color={campaign.progressColor || "primary"}
          />

          {/* Amount & Days */}
          <div className="flex w-full justify-between">
            <div className="flex flex-col">
              <span className="text-xs font-normal text-[#404040]">
                {campaign.amountLabel}
              </span>
              <span className="text-sm font-bold text-[#404040]">
                {formatRupiah(campaign.amountCollected)}
              </span>
            </div>
            {campaign.daysLeft !== undefined && (
              <div className="flex flex-col items-end">
                <span className="text-xs font-normal text-[#404040]">
                  {campaign.daysLabel || "Sisa hari"}
                </span>
                <span className="text-sm font-bold text-[#404040]">
                  {campaign.daysLeft}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="h-px bg-[#e8e8e8] mt-2" />
    </a>
  );
}
