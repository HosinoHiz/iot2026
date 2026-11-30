import { Inter, Lusitana } from 'next/font/google';

// 애플리케이션 전체(primary) 폰트
export const inter = Inter({ subsets: ['latin'] });

// 특정 요소용(secondary) 폰트
export const lusitana = Lusitana({
  weight: ['400', '700'],
  subsets: ['latin'],
});
