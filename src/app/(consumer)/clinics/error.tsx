'use client';

export default function ClinicsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
      <div className="inline-block p-6 bg-red-50 rounded-lg">
        <h2 className="text-2xl font-bold text-red-700 mb-4">無法載入診所資料</h2>
        <p className="text-red-600 mb-6">{error.message || '發生未知的錯誤'}</p>
        <button
          onClick={() => reset()}
          className="px-6 py-2 bg-red-600 text-white rounded hover:bg-red-700 font-medium"
        >
          重試
        </button>
      </div>
    </div>
  );
}
