"use client";

import ImpactStat from "@/components/molecules/ImpactStat";
import { Heart, Users, Home, HandCoins } from "lucide-react";

const stats = [
  {
    value: "2.4M+",
    label: "Campaign Berhasil",
    icon: <Heart className="text-[#00AEF0]" size={20} />,
  },
  {
    value: "13M+",
    label: "Donatur Aktif",
    icon: <Users className="text-[#00AEF0]" size={20} />,
  },
  {
    value: "Rp6.2T+",
    label: "Dana Tersalurkan",
    icon: <HandCoins className="text-[#00AEF0]" size={20} />,
  },
  {
    value: "200K+",
    label: "Penerima Manfaat",
    icon: <Home className="text-[#00AEF0]" size={20} />,
  },
];

export default function ImpactSection() {
  return (
    <section className="py-10 md:py-14 px-4 md:px-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-[#404040]">
            Dampak Nyata Bersama Kitabisa
          </h2>
          <p className="text-sm text-[#999] mt-2">
            Setiap donasi yang kamu berikan berdampak nyata bagi mereka yang membutuhkan
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
          {stats.map((stat) => (
            <ImpactStat
              key={stat.label}
              value={stat.value}
              label={stat.label}
              icon={stat.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
