import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return <main className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8"><Skeleton className="h-8 w-56" /><Skeleton className="mt-4 h-12 max-w-2xl" /><div className="mt-10 grid gap-5 lg:grid-cols-2"><Skeleton className="aspect-video rounded-2xl" /><Skeleton className="aspect-video rounded-2xl" /></div></main>;
}
