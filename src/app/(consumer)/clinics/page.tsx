import Link from 'next/link';
import { parseSearchFilters, applySearchFilters, rankClinics } from '@/lib/ranking';

export const metadata = {
  title: '搜尋診所 | MedStar',
};

// Next.js 16 expects params & searchParams to be Promises
export default async function ClinicsPage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;

  // Convert Next.js searchParams object to URLSearchParams equivalent for parsing
  const params = new URLSearchParams();
  for (const key in searchParams) {
    const value = searchParams[key];
    if (Array.isArray(value)) {
      value.forEach((v) => params.append(key, v));
    } else if (value !== undefined) {
      params.append(key, value);
    }
  }

  const filters = parseSearchFilters(params);
  let results = applySearchFilters(filters);
  results = rankClinics(results);

  const isMapView = filters.view === 'map';

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-6">
        
        {/* Filter Sidebar Placeholder */}
        <aside className="w-full md:w-64 border-r pr-4 mb-6 md:mb-0">
          <h2 className="text-lg font-bold mb-4">篩選條件</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">關鍵字 / 療程</label>
              <input 
                type="text" 
                name="treatment" 
                placeholder="例如: 皮秒雷射" 
                defaultValue={filters.treatment || ''}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">縣市區域</label>
              <select name="city" defaultValue={filters.city || ''} className="w-full border border-gray-300 rounded px-3 py-2 text-sm">
                <option value="">全部地區</option>
                <option value="台北市">台北市</option>
                <option value="新北市">新北市</option>
                <option value="台中市">台中市</option>
                <option value="高雄市">高雄市</option>
              </select>
            </div>
            {/* Provide hidden input to maintain view state */}
            {filters.view && <input type="hidden" name="view" value={filters.view} />}
            <button type="submit" className="w-full bg-indigo-600 text-white rounded px-3 py-2 text-sm hover:bg-indigo-700">
              套用篩選
            </button>
          </form>
        </aside>

        {/* main content */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">符合條件的診所 ({results.length})</h1>
            <div className="flex items-center gap-2">
              <Link
                href={`/clinics?${new URLSearchParams({...Object.fromEntries(params), view: 'list'}).toString()}`}
                className={`px-4 py-2 border rounded-l-md ${!isMapView ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-white text-gray-600'}`}
              >
                列表模式
              </Link>
              <Link
                href={`/clinics?${new URLSearchParams({...Object.fromEntries(params), view: 'map'}).toString()}`}
                className={`px-4 py-2 border rounded-r-md -ml-[1px] ${isMapView ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-white text-gray-600'}`}
              >
                地圖模式
              </Link>
            </div>
          </div>

          {results.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-lg">
              <p className="text-gray-500 mb-4">找不到符合條件的診所</p>
              <Link href="/clinics" className="text-indigo-600 hover:underline">清除篩選條件</Link>
            </div>
          ) : (
            <div className="flex flex-col md:flex-row gap-6">
              {/* list view or map view layout container */}
              <div className={`flex-1 ${!isMapView ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'flex flex-col space-y-4'}`}>
                {results.map((clinic) => (
                  <Link 
                    href={`/clinics/${clinic.clinicId}`} 
                    key={clinic.clinicId}
                    className={`block border rounded-xl overflow-hidden hover:shadow-lg transition-shadow bg-white ${isMapView ? 'flex flex-row' : 'flex-col'}`}
                  >
                    <div className={`bg-gray-200 ${isMapView ? 'w-1/3 h-auto' : 'w-full h-48'}`}>
                      {/* Placeholder for coverImageUrl since we don't have real images in prototype */}
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        Image: {clinic.name}
                      </div>
                    </div>
                    <div className="p-4 flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{clinic.name}</h3>
                      <p className="text-sm text-gray-600 mb-3">{clinic.city} {clinic.district}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {clinic.tags.map(tag => (
                          <span key={tag} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded uppercase">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="text-sm text-gray-500 mb-4">
                        熱門：{clinic.topTreatments.join('、')}
                      </div>
                      <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-auto">
                        <div className="flex items-center text-yellow-500 text-sm">
                          ⭐ {clinic.reviewSummary.avgRating.toFixed(1)} ({clinic.reviewSummary.count})
                        </div>
                        {clinic.hasDirectBooking && (
                          <span className="text-xs text-indigo-600 font-medium">支援直接預約</span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Map view wrapper */}
              {isMapView && (
                <div className="hidden md:block w-96 bg-gray-100 rounded-xl rounded-xl border relative overflow-hidden" style={{ minHeight: '600px' }}>
                  <div className="absolute inset-0 flex items-center justify-center flex-col text-gray-400">
                    <span className="text-4xl mb-2">🗺️</span>
                    <p>Mock Map Canvas</p>
                    <p className="text-sm">({results.length} pins)</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
