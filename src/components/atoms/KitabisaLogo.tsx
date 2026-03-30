"use client";

export default function KitabisaLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 150 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <text x="0" y="30" fontSize="28" fontWeight="700" fontFamily="Rubik, sans-serif" fill="white">
        kita
      </text>
      <text x="56" y="30" fontSize="28" fontWeight="700" fontFamily="Rubik, sans-serif" fill="#00AEF0">
        bisa
      </text>
    </svg>
  );
}
