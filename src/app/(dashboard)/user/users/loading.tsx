import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  const rows = Array.from({ length: 8 });

  return (
    <div className="space-y-4 animate-pulse">
      <div className="flex items-center justify-between">
        <Skeleton className="h-7 w-48 bg-muted" />

        <div className="relative w-full max-w-sm">
          <Skeleton className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-muted" />
          <Skeleton className="h-9 w-full pl-9 bg-muted" />
        </div>
      </div>

      <div className="rounded-md border border-border bg-card min-h-[400px] flex flex-col">
        <div className="border-b border-border px-4 py-3 flex gap-4">
          <Skeleton className="h-4 w-8 bg-muted" />
          <Skeleton className="h-4 w-24 bg-muted" />
          <Skeleton className="h-4 w-24 bg-muted" />
          <Skeleton className="h-4 w-20 bg-muted" />
          <Skeleton className="h-4 w-24 bg-muted" />
          <Skeleton className="h-4 w-16 bg-muted" />
          <Skeleton className="h-4 w-24 bg-muted" />
          <Skeleton className="h-4 w-24 bg-muted" />
          <Skeleton className="h-4 w-16 bg-muted" />
        </div>

        <div className="px-4 py-3 space-y-3">
          {rows.map((_, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between borde border-border rounded-md px-3 py-3"
            >
              <Skeleton className="h-4 w-6 bg-muted" />

              <div className="flex items-center gap-3 flex-1 max-w-[260px]">
                <Skeleton className="h-10 w-10 rounded-full bg-muted" />
                <div className="flex flex-col gap-1 w-full">
                  <Skeleton className="h-4 w-28 bg-muted" />
                  <Skeleton className="h-3 w-40 bg-muted" />
                </div>
              </div>

              <Skeleton className="h-4 w-24 bg-muted" />
              <Skeleton className="h-4 w-20 bg-muted" />
              <Skeleton className="h-4 w-24 bg-muted" />
              <Skeleton className="h-4 w-16 bg-muted" />
              <Skeleton className="h-5 w-20 rounded-full bg-muted" />
              <Skeleton className="h-5 w-24 rounded-full bg-muted" />

              <div className="flex gap-2">
                <Skeleton className="h-8 w-8 rounded bg-muted" />
                <Skeleton className="h-8 w-8 rounded bg-muted" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between px-2 py-4">
        <Skeleton className="h-4 w-24 bg-muted" />
        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-8 rounded bg-muted" />
          <Skeleton className="h-8 w-8 rounded bg-muted" />
          <Skeleton className="h-8 w-8 rounded bg-muted" />
        </div>
      </div>
    </div>
  );
}