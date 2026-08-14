import { Skeleton } from "@/components/ui/skeleton";

export default function AiLoading() {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-7 w-40" />
        <Skeleton className="h-4 w-72" />
      </div>
      <div className="flex flex-1 flex-col gap-4 lg:flex-row lg:items-start">
        <Skeleton className="min-h-[520px] flex-1 rounded-lg" />
        <div className="grid grid-cols-2 gap-3 lg:w-72 lg:shrink-0 lg:grid-cols-1">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-20 rounded-lg" />
          ))}
        </div>
      </div>
    </div>
  );
}
