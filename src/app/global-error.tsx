'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Global App Error Encountered:', error);
  }, [error]);

  return (
    <html lang="zh-TW">
      <body>
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
          <div className="text-center max-w-md w-full">
            <div className="text-red-500 mb-6 text-6xl">⚠️</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">系統發生預期外的錯誤</h1>
            <p className="text-gray-600 mb-8">{error.message || '請稍後再試，或聯絡客服支援。'}</p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => reset()}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition"
              >
                🔄 重新整理
              </button>
              <Link
                href="/reset"
                className="px-6 py-2 bg-gray-100 text-gray-700 border border-gray-300 rounded-lg font-medium hover:bg-gray-200"
              >
                清除資料並回首頁
              </Link>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
