"use client";

interface VerifiedBadgeProps {
  type: "org" | "user";
  className?: string;
}

export default function VerifiedBadge({ type, className = "" }: VerifiedBadgeProps) {
  return (
    <img
      className={`h-3 ml-1 ${className}`}
      src={
        type === "org"
          ? "https://assets.kitabisa.cc/images/icons/icon__verified-org.svg"
          : "https://assets.kitabisa.cc/images/icons/icon__verified-user.svg"
      }
      alt="verified badge"
      width={31}
      height={12}
      loading="lazy"
    />
  );
}
