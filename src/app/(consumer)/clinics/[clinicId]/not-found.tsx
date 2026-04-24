import Link from 'next/link';

export default function ClinicNotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-32 text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">找不到診所</h1>
      <p className="text-gray-600 mb-8">您尋找的診所不存在或已下架。</p>
      <Link href="/clinics" className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium">
        返回搜尋列表
      </Link>
    </div>
  );
}
