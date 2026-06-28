import { Star } from "lucide-react";

interface RatingProps {
  rating: number;
  reviewCount?: number;
  showCount?: boolean;
}

export default function Rating({
  rating,
  reviewCount,
  showCount = true,
}: RatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.3;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center">
        {/* Full stars */}
        {Array.from({ length: fullStars }, (_, i) => (
          <Star
            key={`full-${i}`}
            className="w-4 h-4 text-yellow-400"
            fill="currentColor"
          />
        ))}
        {/* Half star */}
        {hasHalf && (
          <div className="relative w-4 h-4">
            <Star className="absolute w-4 h-4 text-gray-300 dark:text-gray-600" fill="currentColor" />
            <div className="absolute inset-0 overflow-hidden w-[50%]">
              <Star className="w-4 h-4 text-yellow-400" fill="currentColor" />
            </div>
          </div>
        )}
        {/* Empty stars */}
        {Array.from({ length: emptyStars }, (_, i) => (
          <Star
            key={`empty-${i}`}
            className="w-4 h-4 text-gray-300 dark:text-gray-600"
            fill="currentColor"
            fillOpacity={0.3}
          />
        ))}
      </div>
      <span className="text-sm font-semibold text-text-primary dark:text-white">
        {rating.toFixed(1)}
      </span>
      {showCount && reviewCount !== undefined && (
        <span className="text-sm text-text-secondary dark:text-gray-400">
          ({reviewCount.toLocaleString()})
        </span>
      )}
    </div>
  );
}
