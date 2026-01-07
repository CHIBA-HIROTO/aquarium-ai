import { Hero } from '@/components/landing/Hero';
import { Link } from '@/navigation';

export default function Index() {
  return (
    <div className="min-h-screen">
      <Hero />
      <div className="absolute top-4 right-4 flex gap-4 text-sm text-gray-500 z-50">
        <Link href="/" locale="en" className="hover:underline">English</Link>
        <Link href="/" locale="ja" className="hover:underline">日本語</Link>
      </div>
    </div>
  );
}
