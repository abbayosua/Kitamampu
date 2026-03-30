"use client";

import CampaignCardVertical, {
  type CampaignCardVerticalData,
} from "@/components/molecules/CampaignCardVertical";
import DonationBadge from "@/components/atoms/DonationBadge";

const trendingCampaigns: CampaignCardVerticalData[] = [
  {
    id: "trending-1",
    title: "Ramadhan Berbagi: Paket Sembako untuk Mustahik",
    organizerName: "BAZNAS Hub",
    organizerType: "org",
    imageSrc: "https://picsum.photos/seed/kitabisa-trend1/512/320",
    amountCollected: "Rp38.155.852",
    amountLabel: "Tersedia",
    targetAmount: "Rp50.000.000",
    daysLeft: 20,
    daysLabel: "Sisa hari",
    progressPercentage: 76,
    progressColor: "primary",
    badge: { label: "REKOMENDASI", variant: "recommendation" },
    donorsCount: 1256,
  },
  {
    id: "trending-2",
    title: "SEDEKAH TERBAIK: Berikan Perlindungan Jiwa untuk Pejuang Nafkah",
    organizerName: "Salam Setara",
    organizerType: "org",
    imageSrc: "https://picsum.photos/seed/kitabisa-trend2/512/320",
    amountCollected: "Rp217.983.412",
    amountLabel: "Tersedia",
    targetAmount: "Rp300.000.000",
    daysLeft: 15,
    daysLabel: "Sisa hari",
    progressPercentage: 72,
    progressColor: "pink",
    badge: { label: "REKOMENDASI", variant: "recommendation" },
    donorsCount: 3421,
  },
  {
    id: "trending-3",
    title: "Bantu Biaya SPP Sekolah dan PDAM 20 Anak Yatim Piatu",
    organizerName: "Yayasan Pendidikan Anak",
    organizerType: "org",
    imageSrc: "https://picsum.photos/seed/kitabisa-trend3/512/320",
    amountCollected: "Rp15.750.000",
    amountLabel: "Terkumpul",
    targetAmount: "Rp75.000.000",
    daysLeft: 30,
    daysLabel: "Sisa hari",
    progressPercentage: 21,
    progressColor: "primary",
    badge: { label: "TRENDING", variant: "trending" },
    donorsCount: 432,
  },
  {
    id: "trending-4",
    title: "THR dan Paket Sembako untuk 300 Orang Jalanan",
    organizerName: "LMI ZAKAT",
    organizerType: "org",
    imageSrc: "https://picsum.photos/seed/kitabisa-trend4/512/320",
    amountCollected: "Rp89.400.000",
    amountLabel: "Terkumpul",
    targetAmount: "Rp150.000.000",
    daysLeft: 25,
    daysLabel: "Sisa hari",
    progressPercentage: 60,
    progressColor: "primary",
    badge: { label: "TRENDING", variant: "trending" },
    donorsCount: 2187,
  },
  {
    id: "trending-5",
    title: "Renovasi Mushola Al-Hikmah yang Sudah Lapuk",
    organizerName: "Takmir Mushola Al-Hikmah",
    organizerType: "org",
    imageSrc: "https://picsum.photos/seed/kitabisa-trend5/512/320",
    amountCollected: "Rp45.200.000",
    amountLabel: "Terkumpul",
    targetAmount: "Rp120.000.000",
    daysLeft: 45,
    daysLabel: "Sisa hari",
    progressPercentage: 38,
    progressColor: "primary",
    badge: { label: "BARU", variant: "new" },
    donorsCount: 876,
  },
  {
    id: "trending-6",
    title: "Bantu Kebutuhan Mendesak Pengobatan Bayi Penderita Jantung",
    organizerName: "Komunitas Peduli Anak",
    organizerType: "org",
    imageSrc: "https://picsum.photos/seed/kitabisa-trend6/512/320",
    amountCollected: "Rp156.800.000",
    amountLabel: "Terkumpul",
    targetAmount: "Rp250.000.000",
    daysLeft: 10,
    daysLabel: "Sisa hari",
    progressPercentage: 63,
    progressColor: "orange",
    badge: { label: "URGENT", variant: "urgent" },
    donorsCount: 4532,
  },
];

export default function TrendingCampaignSection() {
  return (
    <section className="py-6 md:py-8 px-4 md:px-6">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg md:text-xl font-bold text-[#404040]">
              Donasi
            </h2>
            <p className="text-xs text-[#999] mt-0.5">
              Pilih campaign yang ingin kamu bantu
            </p>
          </div>
          <a
            href="/explore/all"
            className="text-sm text-[#00AEF0] font-semibold hover:text-[#0099cc] transition-colors no-underline"
          >
            Lihat Semua
          </a>
        </div>

        {/* Recommendation Banner */}
        <div className="bg-[#eef9fd] rounded-xl px-4 py-3 mb-4 flex items-center gap-2">
          <DonationBadge label="REKOMENDASI" variant="recommendation" />
          <span className="text-xs text-[#666]">
            Campaign pilihan yang sedang membutuhkan bantuanmu
          </span>
        </div>

        {/* Campaign Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {trendingCampaigns.map((campaign) => (
            <CampaignCardVertical key={campaign.id} campaign={campaign} />
          ))}
        </div>

        {/* Load More */}
        <div className="flex justify-center mt-8">
          <button className="px-8 py-2.5 rounded-full border-2 border-[#00AEF0] text-[#00AEF0] text-sm font-semibold hover:bg-[#00AEF0] hover:text-white transition-all duration-300">
            Lihat Lebih Banyak
          </button>
        </div>
      </div>
    </section>
  );
}
