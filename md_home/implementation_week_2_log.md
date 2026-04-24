# MedStar Implementation Week 2 Log

## 1. Week Lock
- **目前執行週次**：第二週 (Week 2)
- **本週交付物**：消費者端不需登入即可瀏覽的公開頁面，包含首頁、搜尋頁、診所詳情頁與聲明頁面。
- **本週要完成的頁面 / 元件 / 流程**：
  - `/`：首頁（Hero、搜尋 CTA、AI CTA、熱門療程、信任標籤說明、常見問題、Footer）
  - `/clinics`：診所搜尋 / 地圖列表頁
  - `/clinics/[clinicId]`：診所詳情頁
  - `/terms`：條款頁
  - `/privacy`：隱私頁
  - `src/lib/ranking/index.ts` 等搜尋/篩選核心邏輯
- **本週不做的事**：
  - 各種需要登入才能使用的進階功能流程（OTP 登入、個人 AI、聊聊、預約、個人中心等）
  - 診所後台端頁面
- **若需補前置工作，列出原因**：
  - 目前無需補充 Blocking prerequisite。Week 1 之基建已經齊全。

## 2. 本週目標
完成所有不需登入即可使用的消費者端頁面，讓 PM / 設計可開始驗證資訊架構與視覺。

## 3. 本週完成項目
- **消費者首頁 `/`**：實作熱門療程分類、信任標籤說明區塊、常見問題 FAQ，以及診所後台合作入口。
- **診所搜尋頁 `/clinics`**：實作 `parseSearchFilters` / `applySearchFilters` / `rankClinics` 核心邏輯，支援從 `searchParams` 中取得 `categories` / `isInvasive` / `city` 等搜尋條件，並區分地圖與列表模式 (`view=list|map`)。
- **診所詳情頁 `/clinics/[clinicId]`**：根據 `clinicId` 從 mock data 中讀出診所細節、醫師陣容 (`doctors`)、療程價格 (`treatments`) 及過往的評論 (`reviews`)，並依照不同條件動態展現 CTA (直接預約 vs 人工預約)。
- **聲明頁面**：實作 `/terms` 與 `/privacy` 服務條款與隱私權宣告。

## 4. 實際修改的檔案清單
- `src/app/(consumer)/page.tsx`
- `src/app/(consumer)/clinics/page.tsx`
- `src/app/(consumer)/clinics/loading.tsx`
- `src/app/(consumer)/clinics/error.tsx`
- `src/app/(consumer)/clinics/[clinicId]/page.tsx`
- `src/app/(consumer)/clinics/[clinicId]/not-found.tsx`
- `src/app/(consumer)/terms/page.tsx`
- `src/app/(consumer)/privacy/page.tsx`
- `src/lib/ranking/index.ts`

## 5. Blocking prerequisites
無。

## 6. 偏離計畫之處
無。首頁的地圖雖然是 mock，皆以佔位符完整交代設計架構，未來串接真實地圖即可用。

## 7. 已執行的檢查
- `npm run typecheck` (通過 ✅)
- `npm run lint` (0 errors, 0 warnings 通過 ✅)
- `npm run test` (單元測試全數 24 項通過 ✅)
- `npm run build` (Next.js Application 建置成功 ✅)

## 8. 目前已知問題 / 待下週處理項目
已將公開頁面實作完畢，UI 也建立完畢。下週準備進入登入階段與操作使用者狀態。
待下週可以繼續實作 `OTP Login`, `AI UI (chat)` 等登入機制頁面。

## 9. 建議下一個 agent 接手時先看哪些檔案
- `md_home/implementation_plan_v1.md` 來看 Week 3 需要做什麼。
- `src/app/(consumer)/layout.tsx` 看一下架構。
- 測試並確保理解 `src/lib/demo-session` 是怎麼模擬登入使用者的。
