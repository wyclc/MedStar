import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-sm text-center max-w-sm w-full">
        <h1 className="text-6xl font-extrabold text-indigo-600 mb-4">404</h1>
        <h2 className="text-xl font-bold text-gray-900 mb-2">頁面不存在</h2>
        <p className="text-gray-500 text-sm mb-6">您尋找的診所、療程或頁面可能已下架或移至其他網址。</p>
        <Link 
          href="/" 
          className="inline-block bg-indigo-600 text-white font-medium py-2 px-6 rounded-lg hover:bg-indigo-700 transition"
        >
          返回首頁
        </Link>
      </div>
    </div>
  );
}
