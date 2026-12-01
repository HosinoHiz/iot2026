import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // 슬라이드의 experimental.ppr 는 Next.js 16에서 cacheComponents 로 통합됨 (PPR 활성화)
  cacheComponents: true,
};

export default nextConfig;
