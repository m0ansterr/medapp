export default function SkeletonCard() {
  return (
    <div className="skeleton-card animate-pulse">
      {/* Image Skeleton */}
      <div className="skeleton skeleton-image mb-4"></div>
      
      {/* Content Skeleton */}
      <div className="space-y-3">
        {/* Title */}
        <div className="skeleton skeleton-text w-3/4"></div>
        
        {/* Description */}
        <div className="skeleton skeleton-text-sm w-full"></div>
        <div className="skeleton skeleton-text-sm w-2/3"></div>
        
        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="skeleton w-20 h-4"></div>
          <div className="skeleton w-12 h-4"></div>
        </div>
        
        {/* Price and Button */}
        <div className="flex items-center justify-between pt-2">
          <div className="skeleton w-16 h-6"></div>
          <div className="skeleton skeleton-button"></div>
        </div>
        
        {/* Tags */}
        <div className="flex gap-2 pt-2">
          <div className="skeleton w-12 h-5"></div>
          <div className="skeleton w-16 h-5"></div>
        </div>
      </div>
    </div>
  );
}