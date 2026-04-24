import type { Metadata } from 'next';
import './globals.css';
import { APP_NAME, APP_DESCRIPTION } from '@/lib/constants';

export const metadata: Metadata = {
  title: `${APP_NAME} — 台灣醫美資訊查詢與預約平台`,
  description: APP_DESCRIPTION,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <body className="min-h-screen bg-white text-gray-900 antialiased relative">
        {children}
        
        {/* QA/Demo Reset Floating Widget */}
        <div className="fixed bottom-4 left-4 z-50">
          <a href="/reset" className="bg-slate-800 text-slate-200 text-xs px-3 py-1.5 rounded-full shadow-lg opacity-50 hover:opacity-100 transition whitespace-nowrap">
            ⟳ Reset Demo
          </a>
        </div>
      </body>
    </html>
  );
}
