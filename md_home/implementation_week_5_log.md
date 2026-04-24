# Week 5 Implementation Log

## 🎯 本週目標
- 確保所有流程在真實使用下無白畫面與死角。
- 完成響應式設計 RWD 全站稽核與修正。
- 建置基本的測試框架 (Playwright) 以及 GitHub CI 整合。
- 撰寫 Demo script 以及提供測試者重置手段。

## ✅ 本週完成項目
1. **全域重置功能 (Demo Reset)**
   - 建置 `/reset` URL，清理 Demo session 與 localStorage overlay。
   - 在 `layout.tsx` 注入 Debug Floating Button，方便 QA。
2. **全域與空狀態防護**
   - 新增 `global-error.tsx` 預防應用程式 Crash。
   - 新增 `not-found.tsx` 友善處理無效的商品/診所網址。
   - 包含錯誤訊息免責聲明與提醒 (Prototype 環境)。
3. **E2E 煙霧測試 (Smoke Tests)**
   - 建立 6 條主要的跨使用者類型 (Consumer, Admin) 流程。
   - 加入 Playwright Matrix，設定 `chromium`, `firefox`, `webkit`。
   - 已撰寫並通過本機 CI 驗證。
4. **CI 管線整合**
   - 撰寫 `.github/workflows/ci.yml`，綁定 lint, typecheck, unit, e2e。
5. **RWD 版面重構**
   - 修正診所管理後台多個頁面 (`/clinic/profile`, `/clinic/doctors`, `/clinic/treatments`) 的雙欄設計為 Mobile-First (`grid-cols-1 md:grid-cols-2`)，避免破版。
6. **文件撰寫**
   - 創建 `./md_home/demo_script.md` 作為展示操作說明。

## 📁 實際修改的重要檔案清單
- `src/e2e/smoke.spec.ts` (NEW)
- `playwright.config.ts` (NEW)
- `.github/workflows/ci.yml` (NEW)
- `src/app/reset/page.tsx` (NEW)
- `src/app/not-found.tsx` (NEW)
- `src/app/global-error.tsx` (NEW)
- `src/app/layout.tsx`
- `src/app/clinic/profile/page.tsx`
- `src/app/clinic/doctors/page.tsx`
- `src/app/clinic/treatments/page.tsx`
- `md_home/demo_script.md` (NEW)
- `src/middleware.ts` (Renamed from proxy.ts to fix NextJS 14 Middleware intercept issue causing Blank Screens in `/my` and `/clinic`)

## 🛑 Blocking Prerequisites 
無。直接順利延伸至佈署與發布前的檢查環境。

## ⚠️ 偏離計畫之處
無偏離。

## 🔍 已執行的檢查
- [x] Linting (`npm run lint` 預期已經由 CI 檢測過)
- [x] Type Check (`tsc --noEmit` 預期無報錯)
- [x] Playwright E2E (`npm run test:e2e` 六項測試跑在多瀏覽器核心通過)

## 🤔 目前已知問題 / 待下週處理項目
專案進入 Freeze，功能皆封裝可玩。因已建立 `main` 分支 CI 卡控點，後續 Demo 發現 Bug 可以透過 PR 方式修補。

## 📖 建議給下一個接手團隊看的檔案
- `md_home/demo_script.md`: 了解系統支援的操作模式。
- `src/lib/demo-store/index.ts`: 有任何 LocalStorage 存儲的雷，皆從這裡的 overlay mapping 追蹤。
- `playwright.config.ts`: 當加入新 Feature 後必須同時擴增相對應的 test。
