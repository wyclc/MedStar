import { APP_NAME } from '@/lib/constants';

export const metadata = {
  title: `隱私權政策 | ${APP_NAME}`,
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">隱私權政策</h1>
      <div className="prose prose-indigo">
        <p className="text-gray-600 mb-4">
          {APP_NAME} 非常重視您的個人隱私。本隱私權政策說明我們如何收集、使用、保護您的資料。
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">1. 資料的蒐集</h2>
        <p className="text-gray-600 mb-4">
          當您註冊帳號、使用預約或聊聊服務時，我們會蒐集必要的資訊（如姓名、手機、電子信箱等）。
          如果您使用 AI 圖片諮詢功能，上傳之圖片僅供即時分析，除非獲得您的明示同意，否則絕不挪作他用。
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">2. 資料的使用與分享</h2>
        <p className="text-gray-600 mb-4">
          您透過平台發送的預約請求、個人狀況與相關健康提問，將僅限傳送給您指定的合作診所，作為預約與諮詢溝通之用。
          我們承諾，絕不將您的個人資料出售給任何第三方廣告商。
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">3. 資料安全保護</h2>
        <p className="text-gray-600 mb-4">
          我們採取業界標準的安全措施來保護您的資料免於未經授權的存取、篡改或外洩。
          平台內建的對話歷程、預約紀錄，皆於安全環境下傳輸與儲存。
        </p>

        <p className="text-sm text-gray-400 mt-12">最後更新日期：2026年4月</p>
      </div>
    </div>
  );
}
