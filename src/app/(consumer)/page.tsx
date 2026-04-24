import Link from 'next/link';
import { APP_NAME, APP_TAGLINE } from '@/lib/constants';

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4">
      {/* Hero */}
      <section className="py-16 md:py-24 text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
          {APP_NAME}
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8">
          {APP_TAGLINE}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/clinics"
            className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
          >
            🔍 找診所
          </Link>
          <Link
            href="/ai"
            className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-lg border border-indigo-600 text-indigo-600 hover:bg-indigo-50 transition-colors"
          >
            🤖 問 AI
          </Link>
        </div>
      </section>

      {/* 熱門療程分類 */}
      <section className="py-16">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-10">探索熱門療程</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            { tag: '皮秒雷射', icon: '✨', desc: '美白淡斑、縮小毛孔' },
            { tag: '鳳凰電波', icon: '🔥', desc: '緊緻拉提、對抗鬆弛' },
            { tag: '玻尿酸', icon: '💧', desc: '立體澎潤、填補凹陷' },
            { tag: '肉毒桿菌', icon: '💉', desc: '除皺瘦臉、平滑細紋' },
          ].map((item) => (
            <Link
              key={item.tag}
              href={`/clinics?treatment=${item.tag}`}
              className="flex flex-col items-center justify-center p-6 border rounded-xl hover:shadow-md transition-shadow group"
            >
              <span className="text-4xl mb-3 group-hover:scale-110 transition-transform dark:text-gray-100">{item.icon}</span>
              <h3 className="text-lg font-medium text-gray-900">{item.tag}</h3>
              <p className="text-sm text-gray-500 mt-1 text-center">{item.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 信任標籤說明 */}
      <section className="py-16 bg-gray-50 rounded-2xl md:px-12 px-6 my-8">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-10">最值得信賴的醫美資訊平台</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">📋</div>
            <h3 className="font-semibold text-gray-900 mb-2">透明價格區間</h3>
            <p className="text-gray-600 text-sm">不強制最低價惡性競爭，提供合理價格區間範圍，讓您評估預算零壓力。</p>
          </div>
          <div className="text-center">
            <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">🏅</div>
            <h3 className="font-semibold text-gray-900 mb-2">專業原廠認證</h3>
            <p className="text-gray-600 text-sm">清晰標示診所與醫師的原廠儀器及技術認證，確保您的就醫安全。</p>
          </div>
          <div className="text-center">
            <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">⭐</div>
            <h3 className="font-semibold text-gray-900 mb-2">真實術後評論</h3>
            <p className="text-gray-600 text-sm">僅有透過平台完成預約且到店治療的消費者，才能發佈評價，謝絕假水軍。</p>
          </div>
        </div>
      </section>

      {/* 常見問題 FAQ */}
      <section className="py-16">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-10">常見問題</h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {[
            { q: '預約後可以直接去診所嗎？', a: '非侵入性療程可直接透過平台預約並前往。但若是侵入性手術，需送出諮詢請求，由診所人員與您確認後才算正式預約。' },
            { q: '價格為什麼是一個範圍？', a: '每個人需要施打的發數、劑量以及醫師的手法不同，因此我們要求診所提供合理範圍供參考。實際費用需以醫師現場評估為準。' },
            { q: '問 AI 諮詢需要收費嗎？', a: '只要登入平台，即可免費使用個人 AI 助理來初步了解醫美知識與各項療程的差異。' },
          ].map((faq, i) => (
            <div key={i} className="border p-5 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Q: {faq.q}</h3>
              <p className="text-gray-600 text-sm">A: {faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 診所合作入口 */}
      <section className="py-12 text-center border-t">
        <p className="text-gray-600 mb-4">您是診所經營者嗎？想讓更多消費者看見您的專業？</p>
        <Link href="/clinic/login" className="text-indigo-600 font-medium hover:underline">
          前往診所後台管理入口 &rarr;
        </Link>
      </section>
    </div>
  );
}
