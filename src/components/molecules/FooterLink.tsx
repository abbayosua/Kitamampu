"use client";

import { cn } from "@/lib/utils";

interface FooterLinkProps {
  title: string;
  links: { label: string; href: string }[];
  className?: string;
}

export default function FooterLink({ title, links, className }: FooterLinkProps) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <h4 className="text-sm font-semibold text-white">{title}</h4>
      <ul className="flex flex-col gap-2 m-0 p-0">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="text-xs text-gray-400 hover:text-white transition-colors no-underline"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
