import { InvoicesTableSkeleton } from '@/app/ui/skeletons';

// cacheComponents(PPR) 환경에서는 searchParams를 읽는 페이지를 Suspense 경계로 감싸야 함
export default function Loading() {
  return <InvoicesTableSkeleton />;
}
