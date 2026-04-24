'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { getDemoSession, clearDemoSession } from '@/lib/demo-session';

export default function ClinicLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [clinicName, setClinicName] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const session = getDemoSession();
    if (!session || session.role !== 'clinic') {
      router.replace('/clinic/login');
    } else {
      setClinicName(session.clinicName);
    }
  }, [router]);

  if (!mounted) return null;

  // Don't show sidebar on login page
  if (pathname === '/clinic/login') {
    return <>{children}</>;
  }

  const handleLogout = () => {
    clearDemoSession();
    window.location.href = '/';
  };

  const navs = [
    { name: '總覽 Dashboard', href: '/clinic' },
    { name: '診所基本資訊', href: '/clinic/profile' },
    { name: '醫師陣容管理', href: '/clinic/doctors' },
    { name: '療程價格設定', href: '/clinic/treatments' },
    { name: 'AI FAQ 腳本', href: '/clinic/faqs' },
    { name: '預約狀態管理', href: '/clinic/appointments' },
    { name: '諮詢客訴回覆', href: '/clinic/chats' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900 text-white flex-shrink-0 flex flex-col">
        <div className="p-4 border-b border-slate-700 bg-slate-950">
          <h1 className="font-bold text-xl truncate">{clinicName || '診所後台'}</h1>
          <p className="text-xs text-slate-400 mt-1">MedStar 系統終端</p>
        </div>
        <nav className="flex-1 overflow-y-auto py-4">
          <ul>
            {navs.map(nav => {
              const isActive = pathname === nav.href;
              return (
                <li key={nav.href}>
                  <Link 
                    href={nav.href}
                    className={`block px-6 py-3 text-sm transition-colors ${isActive ? 'bg-indigo-600 text-white font-medium' : 'text-slate-300 hover:bg-slate-800'}`}
                  >
                    {nav.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="p-4 border-t border-slate-700">
           <button 
             onClick={handleLogout}
             className="w-full py-2 bg-slate-800 text-rose-400 hover:bg-slate-700 hover:text-white rounded text-sm font-medium transition"
           >
             安全登出系統
           </button>
        </div>
      </aside>

      {/* Main Container */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
         <header className="bg-white border-b h-14 flex items-center px-6 shadow-sm hidden md:flex">
             <div className="text-sm text-gray-500 font-medium">歡迎使用，您可以即時更新所有資料。</div>
         </header>
         <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
           <div className="bg-white border rounded-lg shadow-sm min-h-full">
              {children}
           </div>
         </div>
      </main>
    </div>
  );
}
