"use client";

import UrgentBanner from "@/components/molecules/UrgentBanner";
import CampaignCard, { type CampaignCardData } from "@/components/molecules/CampaignCard";

const urgentCampaigns: CampaignCardData[] = [
  {
    id: "urgent-1",
    title: "BANTUAN DARURAT: Korban Gempa Cianjur Membutuhkan Bantuan",
    organizerName: "Aksi Cepat Tanggap",
    organizerType: "org",
    imageSrc: "https://loremflickr.com/512/288/earthquake,disaster/all",
    amountCollected: "Rp1.234.567.890",
    amountLabel: "Terkumpul",
    daysLeft: 5,
    daysLabel: "Sisa hari",
    progressPercentage: 78,
    progressColor: "orange",
    badge: { label: "URGENT", variant: "urgent" },
    isFeatured: true,
  },
  {
    id: "urgent-2",
    title: "Sedekah Terbaik: Bantu Anak Yatim & Dhuafa di Bulan Suci",
    organizerName: "Yayasan Cahaya Umat",
    organizerType: "org",
    imageSrc: "https://loremflickr.com/512/288/children,orphan/all",
    amountCollected: "Rp567.890.123",
    amountLabel: "Terkumpul",
    daysLeft: 12,
    daysLabel: "Sisa hari",
    progressPercentage: 45,
    progressColor: "pink",
    badge: { label: "URGENT", variant: "urgent" },
    isFeatured: true,
  },
];

export default function UrgentCampaignSection() {
  return (
    <section className="py-4 md:py-6 px-4 md:px-6">
      <div className="mx-auto max-w-7xl">
        <UrgentBanner
          title="Campaign Mendesak"
          description="Mereka sangat membutuhkan bantuanmu sekarang"
          totalCampaigns={24}
        />

        <div className="mt-4 space-y-0">
          {urgentCampaigns.map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </div>
      </div>
    </section>
  );
}
