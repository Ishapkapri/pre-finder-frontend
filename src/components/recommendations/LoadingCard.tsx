'use client'

export function LoadingCard() {
  return (
    <div className="card p-6 animate-pulse">
      {/* Rank Badge Skeleton */}
      <div className="absolute top-4 left-4 w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
      
      {/* Favorite Button Skeleton */}
      <div className="absolute top-4 right-4 w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full"></div>

      {/* Image Skeleton */}
      <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded-lg mb-4 shimmer"></div>

      {/* Content Skeleton */}
      <div className="space-y-3">
        {/* Brand and Title */}
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3 shimmer"></div>
          <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-full shimmer"></div>
          <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-3/4 shimmer"></div>
        </div>

        {/* Rating Skeleton */}
        <div className="flex items-center space-x-2">
          <div className="h-4 w-4 bg-gray-200 dark:bg-gray-700 rounded shimmer"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-12 shimmer"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-20 shimmer"></div>
        </div>

        {/* Price Skeleton */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-24 shimmer"></div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-32 shimmer"></div>
          </div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-16 shimmer"></div>
        </div>

        {/* Explanation Skeleton */}
        <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3">
          <div className="flex items-start space-x-2">
            <div className="w-4 h-4 bg-gray-200 dark:bg-gray-700 rounded mt-0.5 shimmer"></div>
            <div className="flex-1 space-y-2">
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full shimmer"></div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-4/5 shimmer"></div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-3/5 shimmer"></div>
            </div>
          </div>
        </div>

        {/* Specifications Skeleton */}
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3 shimmer"></div>
          <div className="grid grid-cols-2 gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-6 bg-gray-200 dark:bg-gray-700 rounded shimmer"></div>
            ))}
          </div>
        </div>

        {/* Buttons Skeleton */}
        <div className="flex space-x-2 pt-2">
          <div className="flex-1 h-10 bg-gray-200 dark:bg-gray-700 rounded-lg shimmer"></div>
          <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-lg shimmer"></div>
        </div>

        {/* Store Links Skeleton */}
        <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-20 mb-2 shimmer"></div>
          <div className="flex flex-wrap gap-2">
            {[1, 2].map((i) => (
              <div key={i} className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-24 shimmer"></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function LoadingGrid({ count = 3 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <LoadingCard key={index} />
      ))}
    </div>
  )
}