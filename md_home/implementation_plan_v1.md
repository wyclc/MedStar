# MedStar Prototype 五週實作計畫

---

## 1. 文件資訊

| 項目 | 內容 |
|---|---|
| 文件名稱 | `implementation_plan_v1.md` |
| 版本 | v1.0 |
| 狀態 | Draft — 待團隊 review |
| 最後更新日期 | 2026-04-18 |
| 來源文件 | `spot.md`、`prd.md`、`spec.md` |

---

## 2. 專案摘要

### 2.1 專案目標

建立 MedStar 台灣醫美資訊查詢與預約平台的 **prototype**，驗證消費者端「查詢 → 諮詢 → 預約」與診所端「維護資料 → 管理預約 / 對話」兩條核心流程的資訊架構與互動設計。

### 2.2 專案性質

**Prototype / UI-UX Demo**。不做真實後端、不做真實 OTP / AI / 地圖 / 通知串接。所有資料以 mock data 驅動，所有狀態以 browser-side overlay 持久化。

### 2.3 核心交付物

- 消費者端 8 個頁面群組（首頁、搜尋、診所詳情、個人 AI、診所聊聊、預約流程、個人中心、登入 / 條款）
- 診所端 8 個頁面群組（登入、Dashboard、診所資訊、醫師管理、療程設定、FAQ 設定、預約管理、諮詢對話）
- Mock data 種子資料（6 診所 / 12 醫師 / ~30 療程 / 30 評論 / 48 FAQ / 18 聊聊 / 20 預約）
- Demo session / route guard 機制
- GitHub repo + Vercel Preview / Production 部署
- 最低 CI（typecheck + lint + build + unit tests）
- 可 demo 狀態的部署版本

### 2.4 五週後預期成果

一個可在 Vercel Production URL 上操作的完整 prototype，涵蓋消費者端與診所端所有頁面、互動流程、mock 資料、demo auth、錯誤處理與基本 RWD。可用於對內 demo、設計驗證與 stakeholder review。

---

## 3. 實作策略總覽

### 3.1 排序邏輯

| 順序原則 | 說明 |
|---|---|
| 地基先行 | Week 1 先建 repo、專案結構、design token、mock data、demo session、route guard，因為所有頁面都依賴這些 |
| 公開頁優先 | Week 2 先做不需登入的頁面（首頁、搜尋、診所詳情），讓 PM / 設計先驗證資訊架構 |
| 登入後流程接續 | Week 3 做登入、AI、聊聊、預約等需登入的消費者流程 |
| 診所後台集中做 | Week 4 集中做診所端，因為診所端是獨立 route group，且依賴 mock data 已就位 |
| 收尾強化 | Week 5 做 QA 修正、RWD 微調、demo hardening、CI 補強、Production 部署凍結 |

### 3.2 可並行項目

- Mock data 撰寫（Week 1）可與專案結構建置並行
- 消費者端頁面（Week 2-3）可由不同開發者分頁面並行
- 診所端頁面（Week 4）的各子頁面之間大多可並行
- Unit test 撰寫可與對應 feature 實作並行

### 3.3 不能太早做的項目

- **E2E 測試**：需待核心頁面與流程穩定後（Week 4-5）才有意義
- **Demo hardening**：需待所有頁面完成後（Week 5）
- **Production branch freeze**：必須在 Week 5 後半

### 3.4 需先做技術驗證的項目

- Mock map 底圖呈現方式（SVG / 靜態圖 / CSS canvas）→ Week 1 spike
- Demo overlay store 架構（React Context vs 輕量 state library）→ Week 1 決策
- `src/proxy.ts` route gating 是否正確攔截所有保護路由 → Week 2 驗證

---

## 4. Workstreams

### WS-1: Product / PM Alignment

- **目標**：確保 PRD 模糊點在 Week 1 內拍板
- **內容**：Review open questions（PRD §19）、確認 prototype 邊界、確認侵入性 / 非侵入性分流規則
- **依賴**：無

### WS-2: Design / UI Finalization

- **目標**：確保每一頁面在實作前有已確認的 UI 稿
- **內容**：首頁、搜尋頁、診所詳情頁 UI 最遲 Week 1 完成；登入、AI、聊聊、預約 UI 最遲 Week 2 完成；診所端 UI 最遲 Week 3 完成
- **依賴**：WS-1

### WS-3: Frontend Architecture

- **目標**：建立 `src/` 結構、route groups、shared components、design tokens
- **內容**：依 spec 建立 `src/app/(consumer)/`、`src/app/(clinic-admin)/`、`src/components/`、`src/features/`、`src/lib/`、`src/mocks/`、`src/types/`
- **依賴**：WS-2（design token 需 UI 定稿）

### WS-4: Route & Navigation

- **目標**：所有路由可導航、loading / error / not-found 正確運作
- **內容**：建立所有 `page.tsx`、`layout.tsx`、`loading.tsx`、`error.tsx`、`not-found.tsx`
- **依賴**：WS-3

### WS-5: Mock Data / State

- **目標**：撰寫全部 mock seed data，建立 overlay store merge 機制
- **內容**：`src/mocks/seeds/` 全部檔案、`src/mocks/ai/`、`src/mocks/lookup/`、`src/mocks/scenarios/`、overlay merge utility
- **依賴**：WS-3（types 定義）

### WS-6: Auth / Guard Demo Flow

- **目標**：消費者 OTP demo login + 診所 demo login + route protection 完整運作
- **內容**：`src/proxy.ts`、`src/lib/demo-session/`、client hydration guard、session expiry logic
- **依賴**：WS-3、WS-5

### WS-7: Core Page Implementation — Consumer

- **目標**：完成消費者端所有頁面
- **內容**：首頁、搜尋頁、診所詳情頁、個人 AI、診所聊聊、預約流程、個人中心、登入 / 條款
- **依賴**：WS-3、WS-4、WS-5、WS-6（部分頁面）

### WS-8: Core Page Implementation — Clinic Admin

- **目標**：完成診所端所有頁面
- **內容**：Dashboard、診所資訊、醫師管理、療程設定、FAQ 設定、預約管理、諮詢對話
- **依賴**：WS-3、WS-4、WS-5、WS-6

### WS-9: QA / Test Readiness

- **目標**：建立 unit / integration / E2E 測試基礎架構，覆蓋核心邏輯
- **內容**：Vitest 設定、Playwright 設定、核心 lib 函式 unit tests、關鍵流程 E2E smoke tests
- **依賴**：WS-7、WS-8

### WS-10: GitHub / Vercel / CI/CD Setup

- **目標**：repo → Vercel 綁定 → Preview flow → 最小 CI → Production deploy
- **內容**：repo 建立、branch protection、Vercel project 綁定、GitHub Actions CI、環境變數設定
- **依賴**：WS-3

### WS-11: Demo Hardening

- **目標**：確保 demo 版本穩定、無白屏、資料一致、RWD 正確
- **內容**：全站 smoke test、RWD 微調、failure flag 驗證、demo credentials 確認、免責聲明檢查
- **依賴**：WS-7、WS-8、WS-9

---

## 5. 五週總覽

| 週次 | 主題 | 核心產出 |
|---|---|---|
| Week 1 | 地基建設 | Repo、專案結構、design tokens、types、mock data、demo session、route guard、Vercel 綁定 |
| Week 2 | 消費者端公開頁面 | 首頁、搜尋頁（含 mock map）、診所詳情頁、條款 / 隱私頁 |
| Week 3 | 消費者端登入後流程 | OTP 登入、個人 AI、診所聊聊、預約流程、個人中心 |
| Week 4 | 診所端全部頁面 | 診所登入、Dashboard、診所資訊、醫師管理、療程設定、FAQ 設定、預約管理、諮詢對話 |
| Week 5 | QA / Demo / 部署凍結 | RWD 修正、E2E 補強、demo hardening、Production freeze、demo 準備 |

---

## 6. Detailed Weekly Plan

### Week 1：地基建設

#### 本週目標
建立可供所有後續開發依賴的技術基礎設施，包含專案結構、型別定義、mock data、demo session 機制、route guard，並完成 GitHub / Vercel 初始設定。

#### 本週核心產出
- 可 `npm run dev` 啟動的 Next.js App Router 專案
- 完整的 `src/` 目錄結構（依 spec 定義）
- 所有 TypeScript 型別定義（`src/types/`）
- 全部 mock seed data（`src/mocks/seeds/`）
- Demo session 機制（`src/lib/demo-session/`）
- Overlay store 與 merge utility（`src/lib/demo-store/`）
- `src/proxy.ts` route gating
- Design tokens（`tailwind.config` + CSS variables）
- Shared UI 元件骨架（Button、Card、Badge、Toast、Modal、Drawer）
- GitHub repo + Vercel project 綁定 + 首次 Preview deploy

#### 任務拆解

| # | 任務 | 目的 | 依賴 | 可並行 |
|---|---|---|---|---|
| 1.1 | 建立 GitHub repo + branch protection rules | 程式碼管理起點 | 無 | 是 |
| 1.2 | `npx create-next-app` 初始化（App Router / TS / Tailwind / src/ ） | 專案骨架 | 1.1 | 否 |
| 1.3 | 建立 `src/` 完整目錄結構 | 符合 spec 定義的檔案組織 | 1.2 | 否 |
| 1.4 | 設定 `tailwind.config`、CSS variables、design tokens | UI 一致性基礎 | 1.2 | 是（與 1.3） |
| 1.5 | 定義所有 TypeScript types / interfaces（`src/types/`） | 型別安全基礎 | 1.3 | 否 |
| 1.6 | 撰寫所有 mock seed data | 所有頁面的資料來源；6 診所 / 12 醫師 / ~30 療程 / 30 評論 / 48 FAQ / 18 threads / 20 預約 / 10 AI 建議問題 / 個人中心資料 | 1.5 | 否 |
| 1.7 | 撰寫 AI mock 回覆規則（`src/mocks/ai/`） | 個人 AI 與診所聊聊 mock engine | 1.5 | 是（與 1.6） |
| 1.8 | 撰寫 lookup data（`src/mocks/lookup/`） | 篩選器選項來源 | 1.5 | 是（與 1.6） |
| 1.9 | 撰寫 demo credentials（`src/mocks/scenarios/`） | 登入 demo 資料 | 1.5 | 是（與 1.6） |
| 1.10 | 實作 demo session 機制 | 消費者 / 診所 demo 登入 session 管理 | 1.5 | 否 |
| 1.11 | 實作 overlay store + merge utility | 互動資料持久化 | 1.5 | 是（與 1.10） |
| 1.12 | 實作 `src/proxy.ts` route gating | 保護路由 redirect | 1.10 | 否 |
| 1.13 | 實作 client hydration guard hook | Session 校驗補強 | 1.10 | 是（與 1.12） |
| 1.14 | 建立 shared UI 元件骨架 | 跨頁面共用元件 | 1.4 | 是 |
| 1.15 | 建立 layout 元件（Header / Footer / MobileNav） | 頁面框架 | 1.14 | 否 |
| 1.16 | 建立 feedback 元件（EmptyState / LoadingSkeleton / ErrorBlock） | 狀態回饋 UI | 1.14 | 是（與 1.15） |
| 1.17 | 技術 spike：mock map 底圖方案驗證 | 確定 mock map 實作方式 | 1.2 | 是 |
| 1.18 | 技術 spike：overlay store 方案決策 | React Context vs zustand vs jotai | 1.2 | 是（與 1.17） |
| 1.19 | Vercel project 綁定 + 首次 deploy | Preview flow 可用 | 1.1, 1.2 | 否 |
| 1.20 | 設定基本 Vitest + Playwright 環境 | 測試基礎 | 1.2 | 是 |
| 1.21 | 撰寫核心 lib 函式骨架（validators / formatters / safety rules） | Week 2-3 實作依賴 | 1.5 | 是 |

#### 本週交付物
- [x] GitHub repo 可 clone、`main` branch protected
- [x] `npm run dev` 可啟動，首頁顯示 placeholder
- [x] `src/types/` 所有 domain types 可通過 typecheck
- [x] `src/mocks/seeds/` 所有檔案有完整 mock data
- [x] Demo session 可建立 / 讀取 / 過期
- [x] `src/proxy.ts` 可攔截保護路由
- [x] 基本 shared UI 元件可渲染
- [x] Vercel Preview deploy 成功
- [x] Mock map 技術方案已決定
- [x] Overlay store 方案已決定

#### 本週驗收方式
- `npm run typecheck` 通過
- `npm run lint` 通過
- `npm run build` 成功
- Vercel Preview URL 可訪問
- 手動測試 route guard：訪客訪問 `/ai` → redirect `/login?next=/ai`

#### 本週風險與注意事項
- Mock data 量大（6 診所 × 多項資料），需預留充足時間
- Design tokens 需與 UI 設計同步確認；若設計尚未定稿，先用保守 token 再迭代
- `proxy.ts` 在 Next.js 中是相對新的慣例（取代原 `middleware.ts`），需確認版本相容性

---

### Week 2：消費者端公開頁面

#### 本週目標
完成所有不需登入即可使用的消費者端頁面，讓 PM / 設計可開始驗證資訊架構與視覺。

#### 本週核心產出
- 首頁完整實作
- 搜尋頁（含篩選器、列表 / 地圖切換、mock map）
- 診所詳情頁（含醫師、療程價格表、評論、CTA 分流）
- 條款頁 / 隱私頁
- 搜尋 / 篩選 / 排序核心邏輯（`src/lib/`）

#### 任務拆解

| # | 任務 | 目的 | 依賴 | 可並行 |
|---|---|---|---|---|
| 2.1 | 實作首頁（Hero / 搜尋 CTA / AI CTA / 熱門療程 / FAQ / Footer） | 消費者主入口 | W1 完成 | 否 |
| 2.2 | 實作 `SearchFilterBar` 元件 | 搜尋篩選 UI | 2.1 可並行 | 是 |
| 2.3 | 實作 `parseSearchFilters` / `applySearchFilters` / `rankClinics` | 搜尋核心邏輯 | W1.21 | 是（與 2.2） |
| 2.4 | 實作搜尋結果頁 — 列表模式 | 診所結果列表 | 2.2, 2.3 | 否 |
| 2.5 | 實作 `ClinicCard` 元件 | 搜尋結果卡片 | 2.4 | 否 |
| 2.6 | 實作 `MockMapCanvas` 元件 | Mock 地圖展示 | W1.17 spike 結果 | 是（與 2.4） |
| 2.7 | 實作搜尋結果頁 — 地圖模式 + 列表 / 地圖切換 | 雙模式切換 | 2.4, 2.6 | 否 |
| 2.8 | 實作搜尋頁 URL query state 同步 | 篩選條件與 URL 雙向同步 | 2.4 | 否 |
| 2.9 | 實作診所詳情頁 — `ClinicHeroSummary` | 詳情頁首段 | W1 完成 | 是（與 2.4） |
| 2.10 | 實作診所詳情頁 — `DoctorCard` 列表 | 醫師展示 | 2.9 | 否 |
| 2.11 | 實作診所詳情頁 — `TreatmentPricingTable` | 療程價格表 + 侵入性 / 非侵入性 CTA 分流 | 2.9 | 是（與 2.10） |
| 2.12 | 實作診所詳情頁 — `ReviewList` | 評論展示 | 2.9 | 是（與 2.10） |
| 2.13 | 實作診所詳情頁 — sticky bottom CTA（mobile） | 手機版底部行動按鈕 | 2.11 | 否 |
| 2.14 | 實作診所詳情頁 — 環境照片 gallery | 環境圖展示 | 2.9 | 是 |
| 2.15 | 實作條款頁 / 隱私頁 | 靜態內容頁 | W1 完成 | 是 |
| 2.16 | 為搜尋頁建立 `loading.tsx` | 搜尋頁 skeleton | 2.4 | 是 |
| 2.17 | 為診所詳情頁建立 `error.tsx` / `not-found.tsx` | 錯誤與 404 處理 | 2.9 | 是 |
| 2.18 | 撰寫 `parseSearchFilters` / `applySearchFilters` / `rankClinics` unit tests | 搜尋邏輯測試 | 2.3 | 是（與 2.4） |
| 2.19 | 建立最小 GitHub Actions CI（install + typecheck + lint + build + unit） | CI 流程 | W1.20 | 是 |

#### 本週交付物
- [ ] 首頁可從 Preview URL 瀏覽，首屏有搜尋 CTA + AI CTA
- [ ] 搜尋頁可篩選、切換列表 / 地圖，URL query 正確同步
- [ ] 診所詳情頁可展示所有區塊，侵入性 / 非侵入性 CTA 分流正確
- [ ] 條款 / 隱私頁可從 Footer / 登入頁連結進入
- [ ] 搜尋核心邏輯有 unit tests 通過
- [ ] GitHub Actions CI 在 PR 上自動執行

#### 本週驗收方式
- PM 可在 Preview URL 上操作首頁 → 搜尋 → 詳情完整流程
- 搜尋篩選條件切換後結果正確更新
- 地圖 pin 與列表資料一致
- `clinicId` 不存在時顯示 not-found 頁面
- CI 全部通過

#### 本週風險與注意事項
- Mock map 實作可能比預期複雜，需有 fallback 方案（若底圖方案不理想，可先用純列表 + 靜態地圖圖片）
- 診所詳情頁資訊量大，需注意 mobile 版排版
- 評論 / 價格 / 醫師資料缺漏時的空狀態處理不可遺漏

---

### Week 3：消費者端登入後流程

#### 本週目標
完成所有需要登入的消費者端頁面與流程，包含 OTP 登入、個人 AI 對話、診所聊聊、預約流程、個人中心。

#### 本週核心產出
- OTP demo 登入頁
- 個人 AI 對話頁（含 mock AI engine、安全規則）
- 診所聊聊頁（含 AI 回覆 / 轉人工邏輯）
- 預約流程頁（含非侵入性直接預約、侵入性人工預約分流）
- 個人中心（我的預約 / 我的聊聊 / 我的評論）

#### 任務拆解

| # | 任務 | 目的 | 依賴 | 可並行 |
|---|---|---|---|---|
| 3.1 | 實作 `OtpLoginForm` 元件 | 消費者 OTP demo 登入 | W1.10 | 否 |
| 3.2 | 實作 `/login` 頁面 | 登入頁完整流程（手機 → OTP → 條款 → 登入） | 3.1 | 否 |
| 3.3 | 實作 `validateTaiwanMobilePhone` / OTP 驗證邏輯 | 登入驗證規則 | W1.21 | 是（與 3.1） |
| 3.4 | 實作 `PersonalAIChatPanel` 元件 | 個人 AI 對話 UI | W1.7 | 是（與 3.1） |
| 3.5 | 實作 `matchAiSafetyRules` 邏輯 | AI 安全邊界攔截 | W1.7 | 是（與 3.4） |
| 3.6 | 實作 `/ai` 頁面 | 個人 AI 完整頁面（建議問題 / 對話 / 圖片上傳 demo / 免責聲明） | 3.4, 3.5 | 否 |
| 3.7 | 實作 `ClinicChatThread` 元件 | 診所聊聊 UI | W1.7 | 是（與 3.4） |
| 3.8 | 實作 `matchClinicFaqOrEscalate` 邏輯 | 診所 AI FAQ 比對 + 轉人工 | W1.7 | 是（與 3.7） |
| 3.9 | 實作 `/clinics/[clinicId]/chat` 頁面 | 診所聊聊完整頁面 | 3.7, 3.8 | 否 |
| 3.10 | 實作 `BookingStepper` 元件 | 預約多步驟表單 | W1.11 | 是（與 3.7） |
| 3.11 | 實作 `getBookingModeByTreatment` 邏輯 | 侵入性 / 非侵入性分流 | W1.21 | 是（與 3.10） |
| 3.12 | 實作 `/booking/[clinicId]/[treatmentId]` 頁面 | 預約完整頁面 | 3.10, 3.11 | 否 |
| 3.13 | 實作 `/my` 個人中心首頁 | 個人中心入口 | W1.11 | 是（與 3.10） |
| 3.14 | 實作 `/my/appointments` 頁面 | 我的預約清單 + 狀態篩選 | 3.13 | 否 |
| 3.15 | 實作 `/my/chats` 頁面 | 我的聊聊 thread 列表 | 3.13 | 是（與 3.14） |
| 3.16 | 實作 `/my/reviews` 頁面 + `canReviewAppointment` 邏輯 | 我的評論 + 評論資格判斷 | 3.13 | 是（與 3.14） |
| 3.17 | 串接 overlay store：預約寫入 / 聊聊寫入 / 評論寫入 | 互動資料持久化 | 3.12, 3.9, 3.16 | 否 |
| 3.18 | 撰寫 unit tests：登入驗證、AI 安全規則、FAQ 比對、預約分流、評論資格 | 核心邏輯測試覆蓋 | 3.3, 3.5, 3.8, 3.11, 3.16 | 是 |

#### 本週交付物
- [ ] 登入流程可操作：手機 → OTP (demo code 123456) → 條款勾選 → 登入成功 → redirect
- [ ] 個人 AI 可問答，高風險問題出現安全回覆
- [ ] 診所聊聊可對話，FAQ 外問題轉人工
- [ ] 非侵入性療程可選時段 → 送出預約
- [ ] 侵入性療程只能送人工預約請求
- [ ] 個人中心三個子頁面可顯示對應 mock data
- [ ] overlay store 寫入後頁面即時更新
- [ ] 核心邏輯 unit tests 通過

#### 本週驗收方式
- 完整操作消費者主流程 A：搜尋 → 詳情 → 登入 → 預約
- 完整操作消費者主流程 B：首頁 → AI → 診所搜尋 → 預約
- OTP 錯 3 次鎖定驗證
- 高風險 AI 問題安全攔截驗證
- 聊聊轉人工狀態驗證
- 預約寫入後在「我的預約」可見

#### 本週風險與注意事項
- AI mock engine 規則需仔細設計，避免太簡陋影響 demo 品質
- 圖片上傳 demo 只做本地預覽，不需過度投入
- 預約流程的 stepper form 狀態管理較複雜，需預留時間
- Session 過期 → 儲存草稿 → 重新登入後恢復的流程需實作但可簡化

---

### Week 4：診所端全部頁面

#### 本週目標
完成診所端所有頁面，確保診所可透過 demo 後台維護資料、管理預約與對話，並讓 overlay 寫入即時反映至消費者端。

#### 本週核心產出
- 診所登入頁
- Dashboard（KPI 卡片 + 待辦清單）
- 診所資訊維護頁（含圖片 demo 管理）
- 醫師管理頁（CRUD）
- 療程與價格設定頁（CRUD + 侵入性規則）
- AI FAQ 設定頁（CRUD + 模擬問答預覽）
- 預約管理頁（狀態流轉）
- 諮詢對話頁（thread 管理 + 人工回覆）

#### 任務拆解

| # | 任務 | 目的 | 依賴 | 可並行 |
|---|---|---|---|---|
| 4.1 | 實作診所登入頁 + demo credentials 驗證 | 診所端入口 | W1.10 | 否 |
| 4.2 | 實作診所端 `layout.tsx`（側邊導航 / 頂部導航） | 後台框架 | 4.1 | 否 |
| 4.3 | 實作 `DashboardStatCard` + Dashboard 頁面 | 診所營運概覽 | 4.2 | 否 |
| 4.4 | 實作 `ClinicProfileForm` + 診所資訊維護頁 | 診所資料編輯 | 4.2 | 是（與 4.3） |
| 4.5 | 實作 `DoctorEditor` + 醫師管理頁 | 醫師 CRUD | 4.2 | 是（與 4.3） |
| 4.6 | 實作 `TreatmentEditor` + 療程設定頁 | 療程 CRUD + 侵入性規則強制 | 4.2 | 是（與 4.5） |
| 4.7 | 實作 `FaqEditor` + FAQ 設定頁 + 模擬問答預覽 | FAQ CRUD + 預覽 | 4.2 | 是（與 4.6） |
| 4.8 | 實作 `AppointmentStatusManager` + 預約管理頁 | 預約狀態流轉（PENDING → CONFIRMED → COMPLETED 等） | 4.2 | 是（與 4.7） |
| 4.9 | 實作 `getAllowedAppointmentTransitions` 邏輯 | 合法狀態轉換規則 | W1.21 | 是（與 4.8） |
| 4.10 | 實作診所諮詢對話頁（thread 列表 + 人工回覆 + 狀態標記） | 聊聊管理 | 4.2 | 是（與 4.8） |
| 4.11 | 串接 overlay store：診所端所有 CRUD 寫入 | 編輯持久化 + 消費者端即時反映 | 4.4-4.10 | 否 |
| 4.12 | Dashboard 指標與 overlay state 同步 | 待辦數量 / 完成數量即時 | 4.3, 4.11 | 否 |
| 4.13 | 撰寫 unit tests：狀態流轉、價格驗證、侵入性規則 | 核心規則測試 | 4.9, 4.6 | 是 |

#### 本週交付物
- [ ] 診所可用 demo 帳密登入後台
- [ ] Dashboard 顯示正確的 KPI 指標
- [ ] 診所可編輯基本資訊、醫師、療程、FAQ 並儲存
- [ ] 侵入性療程自動禁止直接預約
- [ ] 預約狀態可合法流轉（待確認 → 已確認 → 已完成等）
- [ ] 諮詢對話可人工回覆，thread 狀態更新
- [ ] 診所端編輯後消費者端頁面即時反映新資料
- [ ] unit tests 通過

#### 本週驗收方式
- 完整操作診所主流程：登入 → Dashboard → 編輯資料 → 管理預約 → 人工聊聊回覆
- 修改療程價格後消費者詳情頁顯示新價格
- 確認預約後消費者「我的預約」狀態更新
- 非法狀態轉換被阻擋
- `isInvasive=true` 時 `directBookingEnabled` 強制為 false

#### 本週風險與注意事項
- 診所端 8 個頁面量大，需合理分配人力或精簡低優先功能的 UI 細節
- overlay store 的跨頁面同步需仔細測試
- Dashboard 指標需與 underlying mock + overlay 資料一致，容易出 bug
- 診所端 CRUD 表單較多，需統一驗證模式與錯誤處理

---

### Week 5：QA / Demo / 部署凍結

#### 本週目標
確保整個 prototype 穩定、可 demo、RWD 正確、無白屏或壞掉的流程，完成 Production 部署並凍結 demo branch。

#### 本週核心產出
- 全站 RWD 修正（375px / tablet / desktop）
- E2E smoke tests（6 條 user journey）
- Failure flag 驗證
- Demo credentials 確認
- 免責聲明全站檢查
- 空狀態 / 錯誤狀態全面覆蓋
- Production branch freeze + 部署
- Demo 準備文件

#### 任務拆解

| # | 任務 | 目的 | 依賴 | 可並行 |
|---|---|---|---|---|
| 5.1 | 全站手機版 RWD 檢查與修正（375px） | Mobile first 品質 | W2-4 完成 | 否 |
| 5.2 | 全站 tablet / desktop RWD 檢查 | 桌機可用性 | 5.1 | 否 |
| 5.3 | 實作 E2E smoke tests（6 條 user journey） | 核心流程自動驗證 | W2-4 完成 | 是（與 5.1） |
| 5.4 | 驗證 failure flags 下的錯誤恢復 UI | Demo 健壯性 | W2-4 完成 | 是（與 5.3） |
| 5.5 | 全站空狀態 / 錯誤狀態 / loading 狀態稽核 | 缺漏修補 | W2-4 完成 | 是（與 5.4） |
| 5.6 | 全站免責聲明 / 侵入性標示 / 安全提示檢查 | 醫療資訊合規（prototype 等級） | W2-4 完成 | 是 |
| 5.7 | Demo credentials 與 demo 操作腳本確認 | Demo 準備 | W2-4 完成 | 是 |
| 5.8 | cross-browser 測試（Chrome / Safari mobile / Firefox） | 相容性 | 5.1, 5.2 | 否 |
| 5.9 | CI 補強：E2E smoke 加入 PR check | 自動化品質門 | 5.3 | 否 |
| 5.10 | 修正 QA 回報的 bug 與 UI issue | 品質收尾 | 5.1-5.8 | 否 |
| 5.11 | Production branch freeze（main branch）| 版本凍結 | 5.10 | 否 |
| 5.12 | Production 部署 + 上線驗證 | 最終交付 | 5.11 | 否 |
| 5.13 | 撰寫 demo 操作手冊 / 注意事項 | Demo 支援文件 | 5.12 | 否 |

#### 本週交付物
- [ ] 全站手機版 RWD 無明顯排版問題
- [ ] 6 條 E2E journey 全部通過
- [ ] Failure flags 開啟時 UI 正確恢復
- [ ] 所有頁面的空 / 錯 / loading 狀態正確顯示
- [ ] 免責聲明與安全提示全部到位
- [ ] Production URL 可正常操作
- [ ] Demo 操作手冊完成

#### 本週驗收方式
- 在 Production URL 上完成完整 demo 流程（消費者端 + 診所端）
- Manual QA checklist 全部通過
- E2E tests 在 CI 上通過
- Stakeholder demo rehearsal 成功

#### 本週風險與注意事項
- Week 5 不應有新功能開發，僅做修正與強化
- 若 Week 4 延遲，需在 Week 5 初期快速判斷哪些診所端功能可降級
- RWD 修正可能耗時；建議 Week 2-4 開發時就持續注意 mobile 版
- Production deploy 前需確認環境變數正確（`NEXT_PUBLIC_APP_ENV=production`）

---

## 7. 關鍵技術決策點

| # | 決策內容 | 最晚拍板週次 | 若不拍板的後果 | 建議保守方案 |
|---|---|---|---|---|
| D1 | `src/` + route-thin 結構是否完全依 spec 落地 | Week 1 | 大量重構成本 | 嚴格依 spec 定義 |
| D2 | Demo overlay store 方案（React Context vs zustand vs jotai） | Week 1 | CRUD 頁面實作受阻 | 使用 React Context + useReducer，避免額外依賴 |
| D3 | Mock map 底圖方案（SVG / 靜態圖 / CSS canvas） | Week 1 | 搜尋頁地圖模式無法交付 | SVG 底圖 + absolute positioned pins，最簡實作 |
| D4 | Doctor / clinic 圖片 demo 編輯形式 | Week 1 | 診所端圖片編輯體驗不確定 | preset library（內建 demo 圖片選擇），不做真上傳 |
| D5 | E2E 工具選擇 | Week 1 | Week 5 來不及建立 E2E | Playwright（官方推薦、API 穩定） |
| D6 | Unit test 工具選擇 | Week 1 | 測試基建延遲 | Vitest（與 Vite 生態相容、快速） |
| D7 | Failure flags 觸發方式（env only vs dev panel） | Week 2 | QA 無法方便測試失敗場景 | 先 env only，Week 5 視需要加 dev panel |
| D8 | Session expiry 精確實作 | Week 2 | 過期流程不穩定 | 30 分鐘 client-side inactivity timer + sessionStorage timestamp |
| D9 | `proxy.ts` vs `middleware.ts`（依 Next.js 版本） | Week 1 | Route guard 不正確 | 先確認 Next.js 版本，若不支援 proxy 則回退 middleware |

---

## 8. GitHub / Vercel / CI/CD 里程碑

| 週次 | 里程碑 | 說明 |
|---|---|---|
| Week 1 Day 1 | 建立 GitHub repo | 單一 repo，啟用 branch protection |
| Week 1 Day 1 | `main` branch protection | 禁止直接 push，要求 PR |
| Week 1 Day 2 | Vercel project 綁定 GitHub repo | Git-based deployment 啟用 |
| Week 1 Day 2 | 首次 Preview deploy 成功 | 驗證 build + deploy 流程 |
| Week 1 Day 5 | 環境變數設定完成 | Dev / Preview / Production 分離 |
| Week 2 Day 1 | 最小 CI 上線 | GitHub Actions：install → typecheck → lint → build → unit tests |
| Week 2 起 | PR 產生 Preview Deployment | 每個 PR 可在 Preview URL 驗證 |
| Week 3 | CI 加入 unit test coverage threshold | 確保測試覆蓋率不退步 |
| Week 4 | Preview URL 供 QA 使用 | QA 可在 Preview 上測試 |
| Week 5 Day 3 | CI 加入 E2E smoke tests | PR 自動跑 E2E |
| Week 5 Day 4 | Freeze demo branch | 停止功能性 PR merge |
| Week 5 Day 5 | Production deploy（merge to main） | 最終版本上線 |

---

## 9. Definition of Done

### 9.1 功能層
- [ ] 所有 spec 定義的頁面均已實作
- [ ] 所有核心流程（搜尋、詳情、登入、AI、聊聊、預約、個人中心、診所後台全功能）可操作
- [ ] 侵入性 / 非侵入性療程分流正確
- [ ] AI 安全邊界正確攔截
- [ ] 評論資格判斷正確
- [ ] 預約狀態流轉合法

### 9.2 UI 層
- [ ] Mobile first（375px）RWD 正確
- [ ] Tablet / desktop 可用
- [ ] 所有頁面有 loading / empty / error 狀態
- [ ] 免責聲明與安全提示全部到位
- [ ] 圖片缺失時顯示 placeholder
- [ ] 價格缺值時顯示「需評估後報價」

### 9.3 路由與互動層
- [ ] 所有路由可正確導航
- [ ] Route guard 正確攔截未授權訪問
- [ ] Session 過期正確 redirect
- [ ] 表單 submit 中按鈕 disabled
- [ ] 重複提交已防護
- [ ] 錯誤提交保留使用者輸入

### 9.4 測試層
- [ ] 核心 `lib/` 函式有 unit tests
- [ ] 搜尋邏輯、AI 安全規則、狀態流轉、驗證邏輯有 unit tests
- [ ] 6 條 user journey E2E smoke tests 通過
- [ ] CI 在每次 PR 自動執行

### 9.5 部署層
- [ ] Production URL 可正常訪問
- [ ] Preview deployment 流程正常
- [ ] 環境變數正確設定
- [ ] Build 無 warning（或 warning 已知且可接受）

### 9.6 Prototype 限制說明
- [ ] 所有 demo 級做法已在程式碼中標記 `// TODO: Replace for production`
- [ ] Demo session 不具安全性，已在文件中說明
- [ ] Mock data 不代表真實資料
- [ ] AI 回覆為規則式 mock，非真實 AI

---

## 10. Demo Readiness Checklist

第 5 週 demo 前必查項目：

- [ ] **Demo credentials 確認**：消費者 OTP demo code `123456`、診所 demo 帳密可正常登入
- [ ] **首頁首屏**：3 秒內可辨識「找診所」與「問 AI」兩條主路徑
- [ ] **搜尋流程**：篩選 → 結果 → 詳情頁完整可操作
- [ ] **地圖 / 列表切換**：切換無白屏或資料不一致
- [ ] **診所詳情頁**：醫師、療程、價格、評論、CTA 全部可見
- [ ] **侵入性 / 非侵入性分流**：CTA 文案與流程正確區分
- [ ] **預約成功**：送出後在「我的預約」可見
- [ ] **AI 安全邊界**：高風險問題出現安全回覆，不越界
- [ ] **聊聊轉人工**：狀態 badge 正確更新
- [ ] **診所後台**：登入 → Dashboard → CRUD → 預約管理可操作
- [ ] **跨端資料同步**：診所端編輯後消費者端即時反映
- [ ] **空狀態**：所有清單頁面的空狀態正確顯示
- [ ] **錯誤狀態**：404 / error 頁面正確渲染
- [ ] **免責聲明**：所有 AI 相關頁面有免責聲明
- [ ] **價格聲明**：「實際金額依醫師評估為準」標注
- [ ] **手機版 RWD**：在 iPhone Safari / Android Chrome 上可正常操作
- [ ] **Production URL**：可穩定訪問、無 build error
- [ ] **Demo 操作腳本**：已準備並演練

---

## 11. 風險清單與對策

| # | 風險 | 影響 | 對策 |
|---|---|---|---|
| R1 | PRD / Spec 模糊點未及時拍板 | 功能實作方向錯誤，後期返工 | Week 1 集中確認所有 open questions（PRD §19），以最保守假設先行 |
| R2 | UI 設計稿延遲 | 前端實作被 block | 先以 wireframe 等級實作，後續替換 UI；設計稿最晚 deadline 寫在 WS-2 |
| R3 | Mock data 製作耗時超預期 | Week 1 延遲影響後續所有 week | 可先用最小量 seed data（2 診所）啟動開發，Week 2 補齊剩餘 4 診所 |
| R4 | Mock map 技術方案不穩定 | 搜尋頁地圖模式交付風險 | Week 1 spike，若不理想立刻 fallback 至純列表 + 靜態圖 |
| R5 | 診所端 8 頁面量大 | Week 4 時程壓力 | 頁面優先序：Dashboard → 預約管理 → 聊聊管理 → 療程設定 → 其餘；低優先頁面可簡化 UI |
| R6 | Demo auth 被誤當正式方案 | 安全風險認知落差 | 所有 demo auth 程式碼加 `// DEMO ONLY` 註解；文件明確說明 |
| R7 | Mock data 與真實資料差距 | Demo 後 stakeholder 期望不合理 | Demo 前明確說明資料為 mock；prototype 不代表正式資料品質 |
| R8 | AI mock 回覆品質太差 | Demo 體驗糟糕 | 預寫 20+ 高品質 FAQ 回覆；建議問題引導使用者問有準備好回覆的問題 |
| R9 | overlay store 跨頁面同步 bug | 資料不一致 | 統一 merge 邏輯，寫 unit test 覆蓋；Week 4 重點測試 |
| R10 | 時程壓力導致測試被犧牲 | 品質風險 | Unit test 與 feature 同步寫；E2E 最少覆蓋 6 條 journey |
| R11 | Next.js 版本與 `proxy.ts` 慣例不相容 | Route guard 需重寫 | Week 1 先確認版本；若不支援 proxy 則用 middleware.ts |
| R12 | RWD 問題在 Week 5 才大量暴露 | 修正時間不足 | Week 2-4 就持續在手機版測試；建立 RWD checklist 逐頁驗證 |

---

## 12. 執行紀律

### 12.1 每週寫 code 時如何遵守本計畫

1. **每週開始前**：review 該週任務清單，確認所有依賴已就位
2. **每個 PR**：title 必須對應本計畫的任務編號（如 `W2-4: 實作搜尋結果頁列表模式`）
3. **每個 PR**：不得包含本週範圍外的功能
4. **每週結束時**：更新本文件的對應 checkbox，標記完成 / 未完成 / 延後

### 12.2 可偏離的情況

- UI 設計稿與 spec 有差異，且設計師已確認以設計稿為準
- 技術 spike 發現 spec 建議方案不可行，改用等效替代方案
- Bug fix 需要修改本週範圍外的已完成程式碼
- 某個任務的實作時間明顯短於或長於預期，需調整同週其他任務的優先序

### 12.3 不可偏離的情況

- **不可超做功能**：不可自行加入收藏、推薦、最近瀏覽、論壇等 spec 明確排除的功能
- **不可改變安全邊界**：不可把侵入性療程改成可直接預約
- **不可改變排序規則**：不可把搜尋排序改成價格或廣告優先
- **不可串接真實服務**：不可自行串接真實 map SDK、AI SDK、OTP provider
- **不可擴成正式架構**：不可在 prototype 階段建立正式後端 / 資料庫

### 12.4 偏離時如何記錄

1. 在 PR description 中明確說明偏離原因
2. 在本文件的對應任務行加上 `⚠️ 偏離` 標記與原因
3. 若偏離影響後續週次，需更新後續週次的任務依賴說明
4. 重大偏離（影響 scope 或時程 > 1 天）需通知 PM 並留下書面紀錄
