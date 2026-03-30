"use client";

import {
  Heart,
  Home,
  GraduationCap,
  Stethoscope,
  Dumbbell,
  Sprout,
  Globe,
  HandHelping,
  BookOpen,
  type LucideIcon,
} from "lucide-react";

interface CategoryIconProps {
  category: string;
  size?: number;
  className?: string;
}

const iconMap: Record<string, { icon: LucideIcon; color: string }> = {
  "Bencana Alam": { icon: Globe, color: "text-red-500" },
  "Pendidikan": { icon: GraduationCap, color: "text-blue-500" },
  "Kesehatan": { icon: Stethoscope, color: "text-green-500" },
  "Olahraga": { icon: Dumbbell, color: "text-orange-500" },
  "Lingkungan": { icon: Sprout, color: "text-emerald-500" },
  "Sosial": { icon: HandHelping, color: "text-purple-500" },
  "Rumah Ibadah": { icon: Home, color: "text-amber-500" },
  "Agama": { icon: BookOpen, color: "text-teal-500" },
  "Semua": { icon: Heart, color: "text-pink-500" },
};

export default function CategoryIcon({
  category,
  size = 20,
  className = "",
}: CategoryIconProps) {
  const config = iconMap[category] || { icon: Heart, color: "text-gray-500" };
  const Icon = config.icon;

  return <Icon size={size} className={`${config.color} ${className}`} />;
}
