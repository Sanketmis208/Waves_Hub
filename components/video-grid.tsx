// components/video-grid.tsx
interface VideoGridProps {
  children: React.ReactNode
}

export function VideoGrid({ children }: VideoGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 md:gap-4">
      {children}
    </div>
  )
}