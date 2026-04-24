import Link from 'next/link';
import { APP_NAME, DEMO_BANNER_TEXT } from '@/lib/constants';

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
      {/* Demo Banner */}
      <div className="bg-amber-50 text-amber-800 text-xs text-center py-1 px-4">
        {DEMO_BANNER_TEXT}
      </div>
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-indigo-600">
          {APP_NAME}
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/clinics" className="text-gray-600 hover:text-gray-900">找診所</Link>
          <Link href="/ai" className="text-gray-600 hover:text-gray-900">問 AI</Link>
          <Link href="/my" className="text-gray-600 hover:text-gray-900">個人中心</Link>
          <Link href="/login" className="text-indigo-600 hover:text-indigo-700 font-medium">登入</Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">消費者</h4>
            <ul className="space-y-1 text-gray-600">
              <li><Link href="/clinics" className="hover:text-gray-900">找診所</Link></li>
              <li><Link href="/ai" className="hover:text-gray-900">問 AI</Link></li>
              <li><Link href="/my" className="hover:text-gray-900">個人中心</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">診所</h4>
            <ul className="space-y-1 text-gray-600">
              <li><Link href="/clinic/login" className="hover:text-gray-900">診所後台</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">關於</h4>
            <ul className="space-y-1 text-gray-600">
              <li><Link href="/terms" className="hover:text-gray-900">服務條款</Link></li>
              <li><Link href="/privacy" className="hover:text-gray-900">隱私政策</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-6 pt-6 border-t border-gray-200 text-xs text-gray-400 text-center">
          © 2026 {APP_NAME}. Prototype Demo — 所有資料為模擬用途。
        </div>
      </div>
    </footer>
  );
}

export function MobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 md:hidden">
      <div className="flex items-center justify-around h-14">
        <Link href="/" className="flex flex-col items-center text-xs text-gray-600 hover:text-indigo-600">
          <span className="text-lg">🏠</span>
          <span>首頁</span>
        </Link>
        <Link href="/clinics" className="flex flex-col items-center text-xs text-gray-600 hover:text-indigo-600">
          <span className="text-lg">🔍</span>
          <span>找診所</span>
        </Link>
        <Link href="/ai" className="flex flex-col items-center text-xs text-gray-600 hover:text-indigo-600">
          <span className="text-lg">🤖</span>
          <span>問 AI</span>
        </Link>
        <Link href="/my" className="flex flex-col items-center text-xs text-gray-600 hover:text-indigo-600">
          <span className="text-lg">👤</span>
          <span>我的</span>
        </Link>
      </div>
    </nav>
  );
}
