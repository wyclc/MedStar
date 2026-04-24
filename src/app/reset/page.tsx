'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { resetAllOverlays } from '@/lib/demo-store';
import { clearDemoSession } from '@/lib/demo-session';

export default function ResetPage() {
  const router = useRouter();

  useEffect(() => {
    // 執行全域重置
    resetAllOverlays();
    clearDemoSession();

    // 稍候跳轉回首頁
    const timer = setTimeout(() => {
      router.replace('/');
    }, 1500);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-2xl shadow-sm text-center max-w-sm w-full mx-4">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
          ✓
        </div>
        <h1 className="text-xl font-bold text-gray-900 mb-2">系統已重置</h1>
        <p className="text-gray-500 text-sm">
          所有 Prototype 測試資料與登入狀態已清除還原，即將返回首頁...
        </p>
      </div>
    </div>
  );
}
