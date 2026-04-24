'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { getDemoSession, clearDemoSession } from '@/lib/demo-session';

export default function MyCenterLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const session = getDemoSession();
    if (!session || session.role !== 'consumer') {
       router.replace('/login?next=/my');
    }
  }, [router]);

  if (!mounted) return null;

  const handleLogout = () => {
    clearDemoSession();
    router.replace('/');
  };

  const tabs = [
    { name: '我的預約', href: '/my/appointments' },
    { name: '我的諮詢', href: '/my/chats' },
    { name: '我的評價', href: '/my/reviews' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 flex-shrink-0">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">個人中心</h1>
        <nav className="flex flex-row md:flex-col gap-2 overflow-x-auto pb-4 md:pb-0 mb-6 md:mb-0 hidden-scrollbar">
          {tabs.map((tab) => {
            const isActive = pathname.startsWith(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive 
                    ? 'bg-indigo-50 text-indigo-700' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {tab.name}
              </Link>
            );
          })}
        </nav>
        <button 
          onClick={handleLogout}
          className="w-full text-left px-4 py-2 mt-auto text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors hidden md:block"
        >
          登出
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0">
        <div className="bg-white border rounded-xl p-6 min-h-[500px]">
          {children}
        </div>
      </main>
    </div>
  );
}
