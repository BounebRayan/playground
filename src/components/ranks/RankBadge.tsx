import type { RankTier } from "@/types/rank";
import { RANK_THRESHOLDS } from "@/lib/elo/ranks";
import { cn } from "@/lib/utils";

interface RankBadgeProps {
  tier: RankTier;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: "text-xs px-2 py-0.5",
  md: "text-sm px-3 py-1",
  lg: "text-base px-4 py-1.5",
};

export function RankBadge({
  tier,
  size = "md",
  showLabel = true,
  className,
}: RankBadgeProps) {
  const rank = RANK_THRESHOLDS[tier];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md font-display font-bold uppercase tracking-wider",
        sizeClasses[size],
        className
      )}
      style={{
        color: rank.color,
        backgroundColor: `${rank.color}15`,
        border: `1px solid ${rank.color}40`,
        boxShadow: `0 0 12px ${rank.color}20`,
      }}
    >
      <span
        className="inline-block h-2 w-2 rounded-full"
        style={{ backgroundColor: rank.color }}
      />
      {showLabel && rank.label}
    </span>
  );
}
