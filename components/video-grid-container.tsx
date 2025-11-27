// components/video-grid-container.tsx
'use client';

import { useState } from 'react';
import { VideoGrid } from './video-grid';

interface VideoGridContainerProps {
  children: React.ReactNode[];
  initialDisplayCount?: number; // Default to 12
}

export function VideoGridContainer({ 
  children, 
  initialDisplayCount = 12 
}: VideoGridContainerProps) {
  const [displayCount, setDisplayCount] = useState(initialDisplayCount);
  const [showAll, setShowAll] = useState(false);

  const totalVideos = Array.isArray(children) ? children.length : 1;
  const displayedVideos = showAll 
    ? children 
    : Array.isArray(children) 
      ? children.slice(0, displayCount) 
      : children;
  
  const hasMore = totalVideos > displayCount;

  const handleLoadMore = () => {
    setDisplayCount(prev => Math.min(prev + 12, totalVideos));
  };

  const handleShowAll = () => {
    setShowAll(true);
  };

  return (
    <div className="w-full">
      {/* Video Grid with displayed videos */}
      <VideoGrid>{displayedVideos}</VideoGrid>

      {/* Load More Button */}
      {!showAll && hasMore && (
        <div className="flex flex-col items-center gap-4 mt-8">
          <button
            onClick={handleLoadMore}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-lg hover:shadow-xl"
          >
            Load More Videos
          </button>
          
          <p className="text-gray-400 text-sm">
            Showing {displayCount} of {totalVideos} videos
          </p>

          {/* Optional: Show All Button */}
          <button
            onClick={handleShowAll}
            className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg text-sm font-medium transition-colors"
          >
            Show All Videos
          </button>
        </div>
      )}
    </div>
  );
}