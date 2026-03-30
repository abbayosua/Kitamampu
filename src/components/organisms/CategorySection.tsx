"use client";

import { useState } from "react";
import CategoryItem from "@/components/molecules/CategoryItem";

const categories = [
  "Semua",
  "Bencana Alam",
  "Kesehatan",
  "Pendidikan",
  "Sosial",
  "Olahraga",
  "Rumah Ibadah",
  "Lingkungan",
  "Agama",
];

export default function CategorySection() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  return (
    <section className="py-4 md:py-6 px-4 md:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <CategoryItem
              key={category}
              name={category}
              isActive={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
