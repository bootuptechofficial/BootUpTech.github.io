export default function Skeleton({ className = '', count = 1 }) {
  const skeletonId = Math.random().toString(36).substr(2, 9);
  return (
    <>
      {[...Array(count)].map((_, i) => (
        <div key={`skeleton-${skeletonId}-${i}`} className={`skeleton ${className}`} />
      ))}
    </>
  );
}

export function PostCardSkeleton() {
  return (
    <div className="card">
      <div className="skeleton aspect-video rounded-none" />
      <div className="p-5 space-y-3">
        <div className="skeleton h-5 w-20 rounded-full" />
        <div className="skeleton h-6 w-full" />
        <div className="skeleton h-6 w-3/4" />
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-4 w-2/3" />
        <div className="flex gap-4">
          <div className="skeleton h-4 w-16" />
          <div className="skeleton h-4 w-16" />
        </div>
      </div>
    </div>
  );
}

export function DownloadCardSkeleton() {
  return (
    <div className="card p-5 space-y-3">
      <div className="skeleton h-12 w-12 rounded-xl" />
      <div className="skeleton h-5 w-3/4" />
      <div className="skeleton h-4 w-full" />
      <div className="skeleton h-4 w-1/2" />
      <div className="skeleton h-10 w-full rounded-xl" />
    </div>
  );
}
