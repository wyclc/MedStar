import { APP_NAME } from '@/lib/constants';

export const metadata = {
  title: `服務條款 | ${APP_NAME}`,
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">服務條款</h1>
      <div className="prose prose-indigo">
        <p className="text-gray-600 mb-4">歡迎使用 {APP_NAME}！在您開始尋找與預約醫美服務之前，請詳細閱讀以下服務條款。</p>
        
        <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">1. 服務性質與免責聲明</h2>
        <p className="text-gray-600 mb-4">
          本平台僅作為醫美資訊聚合與預約媒合的工具，並非醫療機構，亦不提供任何醫療診斷或治療建議。
          平台上的價格區間與療程介紹僅供參考，實際費用與療效需透過專業醫師當面評估後方能確認。
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">2. 使用者責任</h2>
        <p className="text-gray-600 mb-4">
          使用者在平台上填寫之個人資料、健康狀況描述，必須真實且準確，避免造成診所端誤判。
          如因刻意隱瞞病史或過敏史而導致的任何副作用或傷害，使用者需自負相關責任。
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">3. 預約與取消政策</h2>
        <p className="text-gray-600 mb-4">
          我們鼓勵良好的預約紀律。若您需要取消或更改預約，請至少提前 24 小時透過平台操作或聯繫診所。
          多次無故未到（No-Show）可能導致您的帳號被暫停預約權限。
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">4. 評論機制</h2>
        <p className="text-gray-600 mb-4">
          為維持平台評價之真實性，僅有透過平台完成預約並實際到店消費的使用者，得於指定期間內留下評論。
          平台保留對於惡意攻擊、廣告或不實言論的刪除權力。
        </p>

        <p className="text-sm text-gray-400 mt-12">最後更新日期：2026年4月</p>
      </div>
    </div>
  );
}
