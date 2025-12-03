"use client";

import { techIcons, brandColors } from "./techData";

interface TechBadgeProps {
  tech: string;
}

export default function TechBadge({ tech }: TechBadgeProps) {
  const Icon = techIcons[tech];
  const brandColor = brandColors[tech] || '#a855f7';

  return (
    <span
      className="group flex items-center gap-2 px-3 py-1.5 bg-stone-700/50 border border-stone-600/50 text-neutral-200 text-sm rounded-lg hover:bg-stone-700 transition-all cursor-default"
      style={{
        ['--brand-color' as string]: brandColor,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = brandColor;
        e.currentTarget.style.backgroundColor = `${brandColor}15`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = '';
        e.currentTarget.style.backgroundColor = '';
      }}
    >
      {Icon && <Icon className="w-4 h-4" />}
      {tech}
    </span>
  );
}
