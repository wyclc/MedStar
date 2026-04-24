# 文件資訊
- **文件名稱：** MedStar Prototype Technical Spec
- **文件版本：** v1.0
- **文件狀態：** Draft for Build / QA / AI Coding Agent
- **最後更新日期：** 2026-04-18
- **文件目的：** 將 Spot 與 PRD 落成可供全端實作、QA 驗證、AI coding agent 執行的技術規格文件
- **來源（Spot / PRD）：** 使用者提供之 Spot 全文與 PRD 全文
- **參考依據（官方 Next.js / 官方 Vercel，若有）：**
  - Next.js 官方 App Router、Project Structure、Server and Client Components、Fetching Data、Authentication、Error Handling、loading / error / not-found / proxy 檔案慣例、Deploying 文件 ([nextjs.org](https://nextjs.org/docs/app))
  - Vercel 官方 Git 部署、GitHub integration、Preview / Production 部署、Environment Variables 文件 ([vercel.com](https://vercel.com/docs/git))

# 前言

## Spec 目的
本文件將 MedStar 第一階段 **prototype** 的功能、頁面、路由、資料、權限、狀態、互動、錯誤處理與測試掛鉤明確化，作為：
- 全端工程實作依據
- QA 測試規劃依據
- AI coding agent 拆解與生成程式碼依據

## 文件定位
本文件是 **技術落地規格**，不是產品願景文件，也不是 PRD 重寫版。  
文件重點在於：
- 路由與頁面怎麼做
- 元件怎麼切
- 狀態怎麼流轉
- mock data 怎麼組
- demo auth / session 怎麼模擬
- 哪些是 prototype 做法、哪些未來必須替換

## 與 PRD 的關係
- Spot 定義了產品問題、角色、prototype 範圍、特殊規則、資料需求與限制
- PRD 定義了資訊架構、流程、角色、功能、業務規則、資料模型方向與 UAT
- 本文件以 **Spot 的 prototype 邊界** 為實作範圍，以 **PRD 的業務規則** 為實作細則
- 若兩者存在鬆散差異，本文件採 **最小可行、保守、不擴 scope** 的技術判斷

## 本文件適用範圍
本文件適用於：
- MedStar 消費者端 prototype
- MedStar 診所端 prototype
- mock data、demo session、互動流程、前端展示層
- 建置、部署、測試與 QA 驗收基準

不適用於：
- 正式 OTP 簡訊服務商串接
- 真實 AI 模型串接
- 真實地圖 API / 排班系統 / HIS / EMR / 金流
- 正式資安方案與正式後端資料庫設計

# 開發範圍與限制

## 本次實作範圍
### 消費者端
- 首頁
- 診所搜尋 / 篩選頁
- 地圖 / 列表切換
- 診所詳情頁
- 個人 AI 對話頁
- 診所聊聊頁
- 預約流程頁
- 個人中心
  - 我的預約
  - 我的聊聊
  - 我的評論
- 手機 OTP demo 登入頁
- 條款 / 隱私頁

### 診所端
- 後台登入頁
- Dashboard
- 診所資訊維護頁
- 醫師管理頁
- 療程與價格設定頁
- AI FAQ 設定頁
- 預約管理頁
- 諮詢對話頁

### 共通
- mock data 種子資料
- demo session / role guard
- demo 狀態流轉
- loading / empty / error / success UI
- 基本 QA 測試掛鉤

## 不在本次範圍
- 真實後端 API / DB
- 真實 OTP 發送與驗證
- 真實 AI 模型 / prompt orchestration / moderation service
- 真實地圖底圖 / geolocation / route guidance
- 真實通知發送（SMS / Email / LINE）
- 真實圖片儲存與敏感資料管控
- 平台管理員後台
- 診所通知模板獨立頁
- 診所評論管理 / 回覆頁
- 個人帳號設定完整頁
- 收藏 / 最近瀏覽 / 推薦診所
- 匿名論壇 / 社群討論 / 電商 / 金流 / 物流
- 多分店管理 / 子帳號 / RBAC 細權限
- 完整醫療診斷、療效保證、病史判讀

## Prototype 限制
- 所有資料以 mock data 為主
- 所有登入、預約狀態、AI 回覆、通知皆為 demo
- 受保護頁面採 **demo 等級 session + route guard**
- 診所後台的 CRUD 僅要求瀏覽器內可見的 demo 持久化，不要求跨裝置同步
- 圖片上傳僅做前端預覽 / demo 覆寫，不做正式存取治理
- 地圖為 mock map，不依賴真實地圖供應商
- 所有醫療相關內容均需顯示中立提示與免責說明

## 風險提醒
- 本產品涉及醫療資訊與敏感圖片情境，prototype 不得讓使用者誤認為已完成正式醫療判斷
- demo session 不具正式安全性，不能視為真實授權機制
- mock 價格、認證、醫師資料若呈現方式不清楚，容易產生誤解，需明確標記為 demo
- 搜尋排序不得表現為競價排序或最低價導向
- 侵入性療程的 CTA、文案、表單流程需嚴格與非侵入性療程分流

# 技術基準

MedStar prototype 採用 Next.js **App Router**、TypeScript、Tailwind CSS 與 Vercel 部署；App Router 為檔案式路由，支援 Server Components、Suspense 與 Server Functions。官方文件同時明確指出 App Router 的 pages / layouts 預設為 Server Components，只有在需要 state、event handlers、browser APIs、custom hooks 時才應改為 Client Components。Route 組織應優先透過 route groups，且舊的 `middleware` 檔案慣例已更名為 `proxy`。([nextjs.org](https://nextjs.org/docs/app))

## Next.js
- 使用 **Next.js App Router**
- 不使用 Pages Router
- 不使用 `getServerSideProps` / `getStaticProps`
- 路由、防呆頁、loading、segment error 皆採 App Router 檔案慣例
- 部署型態選擇 **Node.js server on Vercel**
- 不採 static export，因本 prototype 仍有 route protection、cookie / session 判斷與動態互動；官方文件說明 static export 功能受限。([nextjs.org](https://nextjs.org/docs/app/getting-started/deploying))

## App Router
- 路由由 `src/app/` 定義
- 使用 route groups 隔離：
  - `(consumer)`
  - `(clinic-admin)`
- 使用：
  - `layout.tsx`
  - `loading.tsx`
  - `error.tsx`
  - `not-found.tsx`
  - `global-error.tsx`
  - `proxy.ts`
- `loading.tsx` 僅用於對應 route segment 的 loading skeleton
- `error.tsx` 必須是 Client Component
- `not-found.tsx` 用於 route-level not found；全域 404 不需要採 experimental `global-not-found` ([nextjs.org](https://nextjs.org/docs/app/api-reference/file-conventions/loading))

## TypeScript
- 全專案使用 TypeScript
- 所有 mock models、component props、UI state、status enums、filter params 需有型別
- 禁止以 `any` 作為正式交付型別
- 所有 enum 類狀態需轉為 union types 或 const object + inferred types，避免字串散落

## Tailwind CSS
- 全站使用 Tailwind CSS
- 不另引入大型 CSS framework
- 可加少量 `clsx` / `tailwind-merge` 類工具處理 class 組合
- 設計 token 以 `tailwind.config` 與 CSS variables 管理
- 若專案採 `src/` 目錄，Tailwind content path 必須包含 `src/` 範圍；Next.js 官方 `src` 說明亦提醒若使用 `src`，其他應用程式資料夾會一併移入 `src/`。([nextjs.org](https://nextjs.org/docs/llms-full.txt))

## GitHub
- 以 GitHub repo 為唯一程式碼來源
- Pull Request 為變更審核單位
- `main` 為 production branch
- 所有功能以 feature branch 開發後透過 PR 合併

## Vercel
- 使用 Git-based deployment
- branch push / PR 產生 Preview Deployment
- merge 到 production branch 產生 Production Deployment
- Vercel project 綁定 GitHub repo
- Preview / Production env vars 分開管理；官方文件說明 Preview environment variables 套用於非 production branch，且可做 branch-specific override。([vercel.com](https://vercel.com/docs/git))

## Preview / Production 邏輯
- `main`：Production
- 其他 branches / PR：Preview
- Preview 用於：
  - 設計驗證
  - QA 驗證
  - Demo Review
- Production 僅作 prototype 對外展示，不作正式醫療服務上線

## 是否使用 mock data
- 是
- 所有核心資料均由 `src/mocks/` 提供
- 搜尋、診所資訊、醫師、療程、FAQ、聊聊、預約、dashboard 指標皆以 mock data 建構
- demo 狀態變動以 **seed + browser-side overlay** 實作

## 是否使用 demo auth / session
- 是
- 消費者端：手機 OTP demo flow
- 診所端：帳號 / 密碼 demo flow
- route guard：`src/proxy.ts` + client hydration guard 雙層處理
- session 僅為 prototype 方便驗證流程，不具正式安全性

## 哪些是 demo 級做法
- OTP 驗證碼固定 demo code
- 診所登入使用預置帳號
- session 以 browser cookie + sessionStorage / localStorage 模擬
- 互動寫入 localStorage overlay
- AI 回覆以規則式 mock engine 產生
- 通知僅以 UI 模擬
- 地圖以 mock canvas / 靜態底圖呈現
- 圖片上傳僅做本地預覽或本機 browser-side 保存

## 哪些不是正式安全方案
- client-set cookie
- sessionStorage / localStorage session
- browser 端角色判斷
- 前端可見的 demo credentials
- 敏感圖片的瀏覽器暫存
- 以 mock 規則模擬 AI 與通知
- 無後端審計 log / 無 server authorization

# 專案結構建議

Next.js 官方文件允許使用 `src/` 目錄，並建議以 route groups、shared folders、private folders 組織專案。對此專案，建議採 **`src/` + route-thin + domain folders** 的混合式結構：`app/` 只負責 routing 與 segment files，共用邏輯放在 `features/`、`components/`、`lib/`、`mocks/`、`types/`。([nextjs.org](https://nextjs.org/docs/llms-full.txt))

```txt id="fdyf0s"
/
├─ public/
│  ├─ mock/
│  │  ├─ clinics/
│  │  ├─ doctors/
│  │  ├─ treatments/
│  │  └─ map/
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx
│  │  ├─ global-error.tsx
│  │  ├─ not-found.tsx
│  │  ├─ (consumer)/
│  │  │  ├─ layout.tsx
│  │  │  ├─ page.tsx
│  │  │  ├─ login/
│  │  │  │  └─ page.tsx
│  │  │  ├─ terms/
│  │  │  │  └─ page.tsx
│  │  │  ├─ privacy/
│  │  │  │  └─ page.tsx
│  │  │  ├─ clinics/
│  │  │  │  ├─ page.tsx
│  │  │  │  ├─ loading.tsx
│  │  │  │  └─ [clinicId]/
│  │  │  │     ├─ page.tsx
│  │  │  │     ├─ error.tsx
│  │  │  │     └─ chat/
│  │  │  │        └─ page.tsx
│  │  │  ├─ ai/
│  │  │  │  └─ page.tsx
│  │  │  ├─ booking/
│  │  │  │  └─ [clinicId]/
│  │  │  │     └─ [treatmentId]/
│  │  │  │        └─ page.tsx
│  │  │  └─ my/
│  │  │     ├─ layout.tsx
│  │  │     ├─ page.tsx
│  │  │     ├─ appointments/
│  │  │     │  └─ page.tsx
│  │  │     ├─ chats/
│  │  │     │  └─ page.tsx
│  │  │     └─ reviews/
│  │  │        └─ page.tsx
│  │  ├─ (clinic-admin)/
│  │  │  └─ clinic/
│  │  │     ├─ layout.tsx
│  │  │     ├─ login/
│  │  │     │  └─ page.tsx
│  │  │     ├─ dashboard/
│  │  │     │  └─ page.tsx
│  │  │     ├─ profile/
│  │  │     │  └─ page.tsx
│  │  │     ├─ doctors/
│  │  │     │  └─ page.tsx
│  │  │     ├─ treatments/
│  │  │     │  └─ page.tsx
│  │  │     ├─ faq/
│  │  │     │  └─ page.tsx
│  │  │     ├─ appointments/
│  │  │     │  └─ page.tsx
│  │  │     └─ chats/
│  │  │        └─ page.tsx
│  ├─ proxy.ts
│  ├─ components/
│  │  ├─ ui/
│  │  ├─ layout/
│  │  ├─ feedback/
│  │  └─ shared/
│  ├─ features/
│  │  ├─ auth/
│  │  ├─ clinic-search/
│  │  ├─ clinic-detail/
│  │  ├─ personal-ai/
│  │  ├─ clinic-chat/
│  │  ├─ booking/
│  │  ├─ my-center/
│  │  └─ clinic-admin/
│  ├─ lib/
│  │  ├─ demo-session/
│  │  ├─ demo-store/
│  │  ├─ formatters/
│  │  ├─ validators/
│  │  ├─ ranking/
│  │  ├─ safety/
│  │  └─ constants/
│  ├─ mocks/
│  │  ├─ seeds/
│  │  ├─ ai/
│  │  ├─ lookup/
│  │  └─ scenarios/
│  ├─ providers/
│  ├─ hooks/
│  ├─ types/
│  └─ tests/
│     ├─ unit/
│     ├─ integration/
│     └─ e2e/
├─ package.json
├─ tsconfig.json
├─ next.config.ts
└─ vercel.json
```

## 切分理由
### `src/app/`
- 僅放 route segments、layouts、special files
- 保持 routing 清楚，避免把商業邏輯塞入 page 檔

### `src/components/`
- 放跨頁共用 UI 與 layout components
- `ui/` 放基礎元件，`shared/` 放跨 domain 元件，`feedback/` 放 empty/loading/error 狀態元件

### `src/features/`
- 以產品功能分域切分
- 每個 feature 內可包含 route-specific client components、adapters、view-models
- 有利 AI coding agent 逐 feature 生成與維護

### `src/lib/`
- 僅放純邏輯、純函式與跨 feature 共用規則
- 例如：filter parser、ranking engine、status transition guard、safety keyword matcher
- 方便 unit test

### `src/mocks/`
- 放 seed data、FAQ / AI mock response、scenario fixtures
- 與正式 API schema 相對齊，便於未來替換資料來源

### `src/types/`
- 放 domain model interfaces、union types、DTO types、form types
- 避免 feature 間重複宣告

### `src/tests/`
- 依 unit / integration / e2e 分層
- 減少測試散落在 feature 中造成可見性不足

# 路由與頁面規格

## 路由總覽
| 路由 | 頁面 | 角色 | 是否需登入 |
|---|---|---|---|
| `/` | 首頁 | 訪客 / 消費者 | 否 |
| `/login` | 消費者 OTP demo 登入 | 訪客 / 消費者 | 否 |
| `/terms` | 條款頁 | 全部 | 否 |
| `/privacy` | 隱私頁 | 全部 | 否 |
| `/clinics` | 診所搜尋 / 地圖列表頁 | 訪客 / 消費者 | 否 |
| `/clinics/[clinicId]` | 診所詳情頁 | 訪客 / 消費者 | 否 |
| `/ai` | 個人 AI 對話頁 | 消費者 | 是 |
| `/clinics/[clinicId]/chat` | 診所聊聊頁 | 消費者 | 是 |
| `/booking/[clinicId]/[treatmentId]` | 預約 / 人工預約請求頁 | 消費者 | 是 |
| `/my` | 個人中心首頁 | 消費者 | 是 |
| `/my/appointments` | 我的預約 | 消費者 | 是 |
| `/my/chats` | 我的聊聊 | 消費者 | 是 |
| `/my/reviews` | 我的評論 | 消費者 | 是 |
| `/clinic/login` | 診所登入頁 | 診所 | 否 |
| `/clinic/dashboard` | 診所 Dashboard | 診所 | 是 |
| `/clinic/profile` | 診所資訊維護頁 | 診所 | 是 |
| `/clinic/doctors` | 醫師管理頁 | 診所 | 是 |
| `/clinic/treatments` | 療程與價格設定頁 | 診所 | 是 |
| `/clinic/faq` | AI FAQ 設定頁 | 診所 | 是 |
| `/clinic/appointments` | 預約管理頁 | 診所 | 是 |
| `/clinic/chats` | 諮詢對話頁 | 診所 | 是 |

---

## `/`
### 頁面目的
讓首次進站使用者在首屏理解兩條主路徑：
- 找診所
- 問 AI

### 使用者
- 訪客
- 已登入消費者

### When / What / How / Where
- **When：** 使用者首次進站或從其他頁面返回首頁時
- **What：** 理解平台定位、快速進入搜尋或 AI
- **How：** 點擊 Hero CTA、熱門療程、FAQ
- **Where：** 消費者前台主入口

### 頁面區塊
1. Header
2. Hero 區塊
3. 搜尋 CTA
4. 個人 AI CTA
5. 熱門療程分類
6. 信任標籤說明
7. 常見問題
8. 合作診所入口
9. Footer

### 導頁規則
- 點擊「找診所」→ `/clinics`
- 點擊熱門療程卡 → `/clinics?treatment=<slug>`
- 點擊「問 AI」：
  - 已登入 → `/ai`
  - 未登入 → `/login?next=/ai`

### 未授權 / 過期 / 錯誤
- 首頁本身不需授權
- 若 session 過期，Header 只顯示未登入狀態
- 任何資料載入失敗時，以 fallback mock content 顯示，不阻擋首頁渲染

---

## `/login`
### 頁面目的
提供消費者使用手機 OTP demo flow 登入

### 使用者
- 訪客
- 已登入消費者（若已登入則導回 `next` 或 `/`）

### When / What / How / Where
- **When：** 使用需登入功能時
- **What：** 輸入手機號碼、取得驗證碼、驗證登入
- **How：** 二步驟表單
- **Where：** 消費者受保護流程之前

### 頁面區塊
1. 品牌說明
2. 手機輸入表單
3. OTP 驗證表單
4. 條款勾選區
5. demo 說明區（固定顯示 demo code）
6. 常見錯誤提示區

### 導頁規則
- 成功登入後：
  - 若有 `next` query → 導向 `next`
  - 否則 → `/`
- 條款 / 隱私連結導向對應頁面

### 未授權 / 過期 / 錯誤
- 手機格式錯誤：不可送出 OTP
- OTP 錯誤：顯示錯誤訊息與剩餘次數
- OTP 過期：需重新發送
- 條款未勾選：不可完成登入
- 已登入使用者進入本頁：直接 redirect

---

## `/terms`、`/privacy`
### 頁面目的
提供條款與隱私說明，支援登入與圖片上傳前的閱讀

### 使用者
- 全部

### 頁面區塊
- 頁面標題
- 條文內容
- 返回前頁 / 回首頁 CTA

### 導頁規則
- 可由登入頁、AI 圖片分析條款、Footer 進入

### 未授權 / 過期 / 錯誤
- 無授權需求
- 內容為靜態頁，無特殊錯誤處理

---

## `/clinics`
### 頁面目的
讓使用者依條件搜尋診所，並在列表 / 地圖模式之間切換

### 使用者
- 訪客
- 消費者

### When / What / How / Where
- **When：** 使用者已具備初步需求，想比較診所
- **What：** 根據療程、預算、區域、認證、醫師條件做篩選
- **How：** 篩選器 + URL query state + 結果卡片 + mock map
- **Where：** 消費者主搜尋頁

### 頁面區塊
1. 搜尋摘要列
2. 篩選器區
3. 結果總數 / 排序資訊
4. 模式切換（列表 / 地圖）
5. 診所列表卡片
6. mock 地圖區
7. 空結果區
8. 手機版 sticky filter trigger

### URL Query 規格
- `treatment`
- `category`
- `isInvasive`
- `priceMin`
- `priceMax`
- `city`
- `district`
- `doctorTag`
- `certification`
- `bookable`
- `view=list|map`

### 導頁規則
- 點擊診所卡片 → `/clinics/[clinicId]`
- 點擊聊聊 / 預約 CTA：
  - 未登入 → `/login?next=<target>`
  - 已登入 → 目標頁
- view toggle 更新 query，不另開新 route

### 未授權 / 過期 / 錯誤
- 搜尋頁不需授權
- query 無效時：
  - 忽略非法值
  - 以預設值回退
- 若診所資料載入失敗：顯示頁面級 error block + 重新整理 CTA
- 無結果時：顯示空狀態與清除篩選 CTA

---

## `/clinics/[clinicId]`
### 頁面目的
讓使用者在單頁內完成是否值得進一步諮詢 / 預約的判斷

### 使用者
- 訪客
- 消費者

### When / What / How / Where
- **When：** 搜尋結果中點入單一診所
- **What：** 查看診所、醫師、療程、價格、認證、環境、評論
- **How：** 單頁分段瀏覽 + sticky CTA
- **Where：** 消費者決策頁

### 頁面區塊
1. 診所首圖與摘要
2. 基本資訊（地址、營業時間、交通）
3. 信任標籤（認證 / 資料完整度 / 平台評論）
4. 醫師清單
5. 療程與價格區間
6. 注意事項與價格聲明
7. 環境照片
8. 評論區
9. CTA 區（聊聊 / 預約 / 人工預約）
10. mobile sticky bottom action bar

### 導頁規則
- 點擊療程預約：
  - 非侵入性 → `/booking/[clinicId]/[treatmentId]`
  - 侵入性 → `/booking/[clinicId]/[treatmentId]`（進入人工預約請求模式）
- 點擊「聊聊」→ `/clinics/[clinicId]/chat`
- 醫師卡點擊可展開詳細資訊，不另開頁

### 未授權 / 過期 / 錯誤
- 若 `clinicId` 不存在 → `notFound()`
- 若 session 過期，僅需登入的 CTA 改導至 `/login?next=...`
- 價格與療程資料缺漏時：
  - 顯示「資料待補」
  - 不可渲染成 `0` 或空白誤導

---

## `/ai`
### 頁面目的
提供個人 AI 科普諮詢入口，協助使用者理解療程與風險概念

### 使用者
- 已登入消費者

### When / What / How / Where
- **When：** 使用者想先理解療程差異與基本知識
- **What：** 問答、建議問題、可選圖片分析 demo
- **How：** 對話面板 + 規則式 AI 回覆 + 高風險攔截
- **Where：** 消費者個人 AI 頁

### 頁面區塊
1. 免責聲明
2. 建議問題 chips（10 題）
3. 對話區
4. 圖片上傳區
5. 風險提示區
6. 導向診所搜尋 CTA

### 導頁規則
- 點擊建議問題：直接送入輸入框並送出
- 點擊「找診所」→ `/clinics`
- 圖片分析前需勾選圖片分析同意

### 未授權 / 過期 / 錯誤
- 未登入 → redirect `/login?next=/ai`
- session 過期 → 清除 session，導回登入
- 高風險內容 → 中止一般回答，顯示安全提醒與就醫 / 諮詢醫師建議
- 圖片格式 / 容量不符 → 顯示本地驗證錯誤

---

## `/clinics/[clinicId]/chat`
### 頁面目的
讓使用者與單一診所進行 FAQ 層級問答，必要時轉人工

### 使用者
- 已登入消費者

### When / What / How / Where
- **When：** 使用者對特定診所有問題，或想進一步洽詢
- **What：** 送出文字問題，取得 AI 或人工回覆
- **How：** thread-based 聊天介面
- **Where：** 診所詳情頁延伸流程

### 頁面區塊
1. 診所資訊摘要
2. thread 狀態 badge
3. 訊息串
4. 常見問題快捷按鈕
5. 輸入框與送出按鈕
6. 轉人工說明條

### 導頁規則
- 從診所詳情頁進入時，若無 thread，建立新 thread
- 從我的聊聊進入時，帶入既有 thread
- 若命中高風險 / FAQ 之外問題，thread status 轉為 `PENDING_HUMAN`

### 未授權 / 過期 / 錯誤
- 未登入 → redirect `/login?next=...`
- `clinicId` 無效 → `notFound()`
- 發送失敗 → 保留草稿、顯示 retry CTA
- 已轉人工但無回覆 → 顯示狀態與預期回覆說明，不造成人工假在線誤解

---

## `/booking/[clinicId]/[treatmentId]`
### 頁面目的
根據療程性質，完成：
- 非侵入性：直接預約
- 侵入性：人工預約請求

### 使用者
- 已登入消費者

### When / What / How / Where
- **When：** 使用者已在診所詳情頁決定進一步行動
- **What：** 選擇日期 / 時段或送出人工預約需求
- **How：** stepper form
- **Where：** 消費者行動轉換頁

### 頁面區塊
1. 預約摘要
2. 流程分流提示
3. 表單區
4. 時段選擇區（僅非侵入性）
5. 個人資料確認區
6. 送出結果區

### 導頁規則
- 非侵入性療程：
  - 選日期 → 選時段 → 確認資料 → 送出
- 侵入性療程：
  - 填期望時段 / 預算 / 問題 → 送出人工預約請求
- 成功送出後：
  - 顯示 success 狀態頁
  - CTA 前往 `/my/appointments`

### 未授權 / 過期 / 錯誤
- 未登入 → redirect login
- `clinicId` / `treatmentId` 無效 → `notFound()`
- 非侵入性但無可用時段 → 顯示「目前時段待確認」，改為人工預約請求模式
- 重複送出 → 前端鎖按鈕 + requestId 防重
- session 過期 → 儲存草稿至 localStorage，重新登入後恢復

---

## `/my`
### 頁面目的
個人中心入口，集中導向我的預約、我的聊聊、我的評論

### 使用者
- 已登入消費者

### 頁面區塊
- 個人摘要
- 功能入口卡
- 最近預約摘要
- 最近聊聊摘要
- 可評論提醒

### 導頁規則
- 點卡片進入對應子頁

### 未授權 / 過期 / 錯誤
- 未登入 / 過期：redirect login

---

## `/my/appointments`
### 頁面目的
查看個人預約紀錄與狀態

### 使用者
- 已登入消費者

### 頁面區塊
1. 狀態篩選 tabs
2. 預約卡片清單
3. 預約詳情 drawer / modal
4. 取消申請 CTA（符合規則才顯示）

### 導頁規則
- 點擊單筆 → 展開詳情
- 點擊可評論 CTA → `/my/reviews`

### 未授權 / 過期 / 錯誤
- 未登入 / 過期 → redirect login
- 無資料 → 顯示空狀態 + 回搜尋 CTA

---

## `/my/chats`
### 頁面目的
查看所有診所聊聊 thread 與最新狀態

### 使用者
- 已登入消費者

### 頁面區塊
1. thread 列表
2. 狀態 badge
3. 最後訊息摘要
4. 點擊後導至對應 chat page

### 未授權 / 過期 / 錯誤
- 未登入 / 過期 → redirect login
- 無資料 → 顯示空狀態

---

## `/my/reviews`
### 頁面目的
展示可評論 / 已評論 / 不可評論的訂單狀態，並完成評論提交

### 使用者
- 已登入消費者

### 頁面區塊
1. 可評論區
2. 已評論區
3. 不可評論說明區
4. 評論表單 modal / sheet

### 導頁規則
- 只允許從 eligible appointment 建立 review
- 送出成功後留在本頁，狀態更新為已評論

### 未授權 / 過期 / 錯誤
- 未登入 / 過期 → redirect login
- 超過評論期限 → 禁止送出並顯示原因
- 已評論訂單不可再次評論

---

## `/clinic/login`
### 頁面目的
診所端 demo 登入入口

### 使用者
- 訪客
- 診所人員

### 頁面區塊
1. 帳號 / 電話欄位
2. 密碼欄位
3. demo 帳號說明
4. 錯誤提示區

### 導頁規則
- 成功登入 → `/clinic/dashboard`

### 未授權 / 過期 / 錯誤
- 錯誤帳密 → 顯示錯誤訊息
- 已登入診所帳號 → redirect dashboard

---

## `/clinic/dashboard`
### 頁面目的
讓診所端快速掌握待辦與今日概況

### 使用者
- 已登入診所

### 頁面區塊
1. KPI 卡片
2. 待處理預約清單
3. 待人工接手聊天清單
4. 熱門療程摘要
5. 快速入口

### 導頁規則
- 點擊卡片可導至對應管理頁
- 點擊待辦列導至對應 appointment / chat 詳情區塊

### 未授權 / 過期 / 錯誤
- 未登入 / role mismatch → `/clinic/login`
- 若 dashboard 來源資料缺漏，仍顯示卡片骨架與 0/待補資料，不顯示崩潰頁

---

## `/clinic/profile`
### 頁面目的
編輯診所基本資訊與展示內容

### 使用者
- 已登入診所

### 頁面區塊
1. 基本資訊表單
2. 營業時間編輯
3. 地址 / 交通資訊
4. 封面圖 / 環境照 demo 管理
5. 預覽區
6. 儲存 / 重設按鈕

### 導頁規則
- 儲存後停留本頁並顯示成功狀態
- 可切回 dashboard

### 未授權 / 過期 / 錯誤
- 未登入 → `/clinic/login`
- 表單驗證錯誤 → 保留輸入值
- demo save failure → 顯示失敗提示，不清空表單

---

## `/clinic/doctors`
### 頁面目的
管理醫師資料、專長、證照 / 認證展示

### 使用者
- 已登入診所

### 頁面區塊
1. 醫師列表
2. 新增 / 編輯 drawer
3. 證照 / 認證欄位
4. 前台顯示預覽
5. 儲存區

### 導頁規則
- 編輯既有醫師
- 新增醫師
- 刪除僅 demo soft delete

### 未授權 / 過期 / 錯誤
- 未登入 → login
- 必填未完成不可儲存
- 若 soft delete 後導致 0 位醫師，需顯示空狀態，不得讓詳情頁直接壞掉

---

## `/clinic/treatments`
### 頁面目的
管理療程、侵入性分類與價格區間

### 使用者
- 已登入診所

### 頁面區塊
1. 療程列表
2. 篩選（類別 / 侵入性）
3. 新增 / 編輯表單
4. 價格區間欄位
5. 是否可直接預約欄位（系統導出）
6. 修改時間顯示

### 導頁規則
- 新增 / 編輯後列表立即更新
- 可由 dashboard 熱門療程卡片導回此頁

### 未授權 / 過期 / 錯誤
- `isInvasive=true` 時不得允許 direct booking
- 價格上下限錯誤不可儲存
- 若療程被 consumer 既有 appointment 參照，僅允許 soft archive，不允許 hard delete

---

## `/clinic/faq`
### 頁面目的
維護診所 FAQ、AI 可答內容與轉人工條件

### 使用者
- 已登入診所

### 頁面區塊
1. FAQ 列表
2. 新增 / 編輯表單
3. 必問欄位設定
4. 轉人工條件設定
5. 模擬問答預覽

### 導頁規則
- 儲存後保留於本頁
- 可從 chat page 快速跳轉回本頁調整 FAQ

### 未授權 / 過期 / 錯誤
- FAQ 問題 / 回答為空不可儲存
- 關鍵字設定重複需提示但可合併

---

## `/clinic/appointments`
### 頁面目的
查看與處理預約狀態

### 使用者
- 已登入診所

### 頁面區塊
1. 狀態 tabs
2. 預約表格 / 卡片
3. 詳情面板
4. 狀態變更 actions
5. 提醒訊息 preview

### 導頁規則
- 待確認 → 已確認 / 待補資料 / 已取消
- 已確認 → 已完成 / 未到店 / 已取消
- 待補資料 → 已確認 / 已取消
- 狀態變更後即時更新 dashboard 指標

### 未授權 / 過期 / 錯誤
- 非法狀態轉換不可執行
- 找不到 appointment → 顯示頁內錯誤，不整頁崩潰
- demo failure 時需回復原狀態

---

## `/clinic/chats`
### 頁面目的
讓診所查看 thread、人工接手與標記狀態

### 使用者
- 已登入診所

### 頁面區塊
1. thread 清單
2. 狀態篩選（AI 處理中 / 待人工 / 已回覆）
3. 訊息串檢視區
4. 人工回覆輸入區
5. 標記按鈕（已解決 / 待追蹤 / 可轉預約）

### 導頁規則
- 點 thread 顯示內容
- 人工送出後 thread status 變更
- 可標記「可轉預約」供 dashboard 統計

### 未授權 / 過期 / 錯誤
- 無 thread 顯示空狀態
- 發送失敗保留輸入文字
- role mismatch 不可進入

# Server / Client 邊界

Next.js 官方指出 App Router 的 pages / layouts 預設為 Server Components，只有在需要 state、event handlers、browser-only APIs 時才切成 Client Components。因此本專案採 **server-first + client islands**：公開只讀頁面優先 server render，登入、表單、聊天、filters、map toggle 等互動區塊才 client 化。([nextjs.org](https://nextjs.org/docs/app/getting-started/server-and-client-components))

## 優先採 server-first 的頁面 / 元件
### 頁面
- `/`
- `/terms`
- `/privacy`
- `/clinics`
- `/clinics/[clinicId]`
- `/clinic/dashboard` 的初始骨架與 KPI seed 讀取

### 元件
- Header / Footer skeleton
- Hero static 區塊
- FAQ static 區塊
- 診所詳情頁的只讀資料區塊
- 評論列表只讀內容
- Dashboard stat seeds

### 原則
- 公開資料頁初始渲染以 `src/mocks/seeds` 讀取靜態資料
- server component 負責：
  - 解析 route params / search params
  - 讀取 seed data
  - 執行篩選 / 排序純邏輯
  - 傳入 serializable props 給 client components

## 一定要是 client component 的部分
- OTP 登入表單
- 診所登入表單
- 篩選器 UI
- 地圖 / 列表切換控制
- map pins hover / select 互動
- 個人 AI chat composer
- 診所聊天 composer
- 預約 stepper form
- admin CRUD forms
- localStorage overlay hydration
- toast / inline feedback
- modal / drawer / sheet
- 圖片本地預覽

## 避免不必要 client 化的原則
- 不可把整個搜尋頁做成單一大 Client Page
- 不可把整個診所詳情頁做成 Client Page 只為了展開 / 收合
- 醫師資訊、評論清單、價格表等純展示內容應保持 server-rendered
- 只把互動控制層拆成 client components
- 所有 filter / ranking 純邏輯應位於 `lib/`，不可綁在 UI component

## `loading.tsx` / `error.tsx` / `not-found.tsx`
- `loading.tsx` 用於搜尋頁與資料較重的 detail segment skeleton
- `error.tsx` 用於單一路由段錯誤回復 UI，且必須為 Client Component
- `not-found.tsx` 用於無效診所 / 無效療程 / 路由不存在情境 ([nextjs.org](https://nextjs.org/docs/app/api-reference/file-conventions/loading))

## `proxy.ts`
- 使用 `src/proxy.ts`
- 只做高層 route gating 與 redirect
- 不做複雜資料權限驗證
- 正式版需改為 server-side auth / authorization 機制
- 若使用 `src/`，官方文件明確提醒 Proxy 應放在 `src` 內 ([nextjs.org](https://nextjs.org/docs/llms-full.txt))

# 畫面區塊與元件規格

## 1. `SearchFilterBar`
- **用途：** 搜尋頁條件輸入與變更
- **顯示內容：**
  - 療程
  - 地區
  - 價格區間
  - 醫師資歷
  - 原廠認證
  - 是否可直接預約
  - 重設按鈕
- **輸入 / 輸出：**
  - Input: `SearchFilters`
  - Output: `onChange(filters)`, `onApply()`, `onReset()`
- **狀態：**
  - default
  - dirty
  - applying
- **空狀態：** 所有欄位為預設值
- **錯誤狀態：** 價格上下限錯誤、無效地區值
- **loading 狀態：** apply 後按鈕 disabled + spinner
- **success / failure 行為：**
  - success：更新 URL query
  - failure：保留輸入值並顯示錯誤
- **Props / Data Contract：**
```ts id="1hhrjs"
type SearchFilters = {
  treatment?: string
  category?: string
  isInvasive?: boolean
  priceMin?: number
  priceMax?: number
  city?: string
  district?: string
  doctorTag?: string[]
  certification?: string[]
  bookable?: boolean
  view?: 'list' | 'map'
}
```

## 2. `ClinicCard`
- **用途：** 搜尋結果中顯示單一診所摘要
- **顯示內容：** 名稱、地區、標籤、封面圖、主打療程、距離、評論摘要、CTA
- **輸入 / 輸出：**
  - Input: `ClinicSearchResult`
  - Output: `onViewDetail`, `onChat`, `onBook`
- **狀態：**
  - normal
  - selected（地圖對應）
- **空狀態：** 不適用
- **錯誤狀態：** 圖片缺失時顯示 placeholder
- **loading 狀態：** skeleton card
- **success / failure 行為：** CTA 導頁
- **Props / Data Contract：**
```ts id="r8kb1i"
type ClinicSearchResult = {
  clinicId: string
  name: string
  city: string
  district: string
  coverImageUrl: string
  tags: string[]
  distanceLabel?: string
  topTreatments: string[]
  reviewSummary: {
    avgRating: number
    count: number
  }
  hasDirectBooking: boolean
}
```

## 3. `MockMapCanvas`
- **用途：** 顯示 mock 地圖與 pins
- **顯示內容：** 底圖、pins、選中卡片
- **輸入 / 輸出：**
  - Input: `MapPin[]`, `selectedClinicId?`
  - Output: `onSelectPin(clinicId)`
- **狀態：**
  - list-linked
  - selected
- **空狀態：** 無 pin 時顯示空底圖與提示
- **錯誤狀態：** 底圖資源缺失時顯示純列表 fallback
- **loading 狀態：** skeleton block
- **success / failure 行為：** 點 pin 高亮對應診所卡
- **備註：** 不做 geolocation、導航、真實底圖

## 4. `ClinicHeroSummary`
- **用途：** 診所詳情頁首段摘要
- **顯示內容：** 名稱、地址、營業時間、封面圖、信任標籤、CTA
- **輸入 / 輸出：**
  - Input: `ClinicDetail`
  - Output: CTA click events
- **狀態：**
  - normal
  - sticky mobile CTA active

## 5. `DoctorCard`
- **用途：** 顯示單一醫師資料
- **顯示內容：** 照片、姓名、學經歷、專科資格、原廠認證、專長療程
- **輸入 / 輸出：**
  - Input: `Doctor`
  - Output: `onExpand?`
- **空狀態：** 若某欄缺漏顯示 `資料待補`
- **錯誤狀態：** 照片缺失顯示 placeholder

## 6. `TreatmentPricingTable`
- **用途：** 呈現療程、侵入性、價格、注意事項與 CTA
- **顯示內容：**
  - 療程名稱
  - 分類
  - 是否侵入性
  - 價格區間
  - 注意事項
  - 可否直接預約
- **輸入 / 輸出：**
  - Input: `Treatment[]`
  - Output: `onBook(treatmentId)`
- **狀態：**
  - normal
  - noAvailability
- **空狀態：** 顯示 `目前尚無公開療程資料`
- **錯誤狀態：** 價格缺值顯示 `需評估後報價`
- **success / failure 行為：** 依侵入性導至相同 booking route 的不同 mode

## 7. `ReviewList`
- **用途：** 顯示平台內完成療程後的評論
- **顯示內容：** 星等、文字、標籤、是否平台完成療程
- **輸入 / 輸出：**
  - Input: `Review[]`
- **狀態：**
  - normal
  - truncated
- **空狀態：** `目前尚無評論`
- **錯誤狀態：** review 格式異常時略過異常資料並記錄 console warning

## 8. `OtpLoginForm`
- **用途：** 消費者 OTP demo 登入
- **顯示內容：** 手機、OTP、條款勾選、倒數計時、錯誤訊息
- **輸入 / 輸出：**
  - Input: none
  - Output: `onLoginSuccess(nextUrl?)`
- **狀態：**
  - idle
  - otpSent
  - verifying
  - locked
- **空狀態：** 初始未輸入
- **錯誤狀態：** 手機格式錯、OTP 錯、OTP 過期、次數過多
- **loading 狀態：** verifying spinner
- **success / failure 行為：**
  - success：建立 demo consumer session
  - failure：保留當前步驟與輸入值

## 9. `PersonalAIChatPanel`
- **用途：** 個人 AI 對話體驗
- **顯示內容：** 建議問題、對話串、輸入框、圖片預覽、免責聲明
- **輸入 / 輸出：**
  - Input: `messages`, `suggestedQuestions`
  - Output: `onSend(text, image?)`
- **狀態：**
  - idle
  - generating
  - escalated
- **空狀態：** 顯示 10 個建議問題
- **錯誤狀態：** 發送失敗 / 圖片驗證失敗
- **loading 狀態：** AI typing skeleton
- **success / failure 行為：**
  - success：append assistant message
  - failure：保留 user draft

## 10. `ClinicChatThread`
- **用途：** 診所聊聊對話面板
- **顯示內容：** thread 狀態、訊息串、快捷 FAQ、輸入框
- **輸入 / 輸出：**
  - Input: `thread`, `messages`
  - Output: `onSend`, `onEscalate?`
- **狀態：**
  - `AI_REPLIED`
  - `PENDING_HUMAN`
  - `HUMAN_REPLIED`
- **空狀態：** 新 thread welcome message
- **錯誤狀態：** 發送失敗
- **loading 狀態：** AI response typing
- **success / failure 行為：** 狀態 badge 即時更新

## 11. `BookingStepper`
- **用途：** 預約 / 人工預約請求多步驟表單
- **顯示內容：** step header、表單區、時段選擇、確認頁
- **輸入 / 輸出：**
  - Input: `clinic`, `treatment`, `availableSlots?`, `userProfile`
  - Output: `onSubmit(payload)`
- **狀態：**
  - step1 / step2 / step3
  - submitting
  - success
  - failure
- **空狀態：** 無可預約時段時降級成人工預約
- **錯誤狀態：** 表單驗證失敗、slot 不可用
- **loading 狀態：** submitting spinner
- **success / failure 行為：**
  - success：寫入 demo appointments
  - failure：保留資料

## 12. `DashboardStatCard`
- **用途：** Dashboard KPI 卡片
- **顯示內容：** 指標名稱、數值、次標、快捷入口
- **輸入 / 輸出：**
  - Input: `label`, `value`, `trend?`, `href?`
- **狀態：**
  - normal
  - alert
- **空狀態：** 值為 0
- **錯誤狀態：** 顯示 `—`

## 13. `ClinicProfileForm`
- **用途：** 編輯診所資訊
- **顯示內容：** 診所名稱、地址、電話、營業時間、簡介、交通、圖片
- **輸入 / 輸出：**
  - Input: `ClinicProfile`
  - Output: `onSave(draft)`
- **狀態：**
  - pristine
  - dirty
  - saving
  - saved
- **空狀態：** 預設為 seed data
- **錯誤狀態：** 必填未完成 / save failure
- **success / failure 行為：** 儲存成功顯示 timestamp

## 14. `DoctorEditor`
- **用途：** 新增 / 編輯醫師
- **顯示內容：** 姓名、照片、學經歷、專科資格、認證、專長、介紹
- **輸入 / 輸出：**
  - Input: `DoctorDraft`
  - Output: `onSave`, `onDelete`
- **狀態：**
  - create
  - edit
  - deleting

## 15. `TreatmentEditor`
- **用途：** 新增 / 編輯療程與價格
- **顯示內容：** 名稱、類別、是否侵入性、價格區間、注意事項
- **輸入 / 輸出：**
  - Output: `onSave`, `onArchive`
- **規則：**
  - `isInvasive=true` 時 `directBookingEnabled=false` 且只讀
  - 價格區間需 `min <= max`

## 16. `FaqEditor`
- **用途：** 編輯 FAQ 與轉人工條件
- **顯示內容：** 問題、回答、關鍵字、必問欄位
- **輸入 / 輸出：**
  - Output: `onSave`, `onDelete`
- **狀態：**
  - create / edit

## 17. `AppointmentStatusManager`
- **用途：** 處理預約狀態流轉
- **顯示內容：** 當前狀態、可執行 actions、歷程摘要
- **輸入 / 輸出：**
  - Input: `Appointment`
  - Output: `onTransition(nextStatus)`
- **狀態：**
  - action-ready
  - updating
  - success
  - failure
- **規則：** 僅允許合法 transition

# 資料與 Mock Data 規格

## mock data 放置方式
- 所有靜態種子資料放於 `src/mocks/seeds/`
- AI 回覆模板放於 `src/mocks/ai/`
- 篩選 lookup 與 option lists 放於 `src/mocks/lookup/`
- demo 互動場景資料放於 `src/mocks/scenarios/`

## 檔案位置建議
```txt id="zde72y"
src/mocks/
├─ seeds/
│  ├─ clinics.ts
│  ├─ doctors.ts
│  ├─ treatments.ts
│  ├─ reviews.ts
│  ├─ clinic-faqs.ts
│  ├─ threads.ts
│  ├─ appointments.ts
│  ├─ users.ts
│  └─ dashboard.ts
├─ ai/
│  ├─ personal-ai.ts
│  ├─ clinic-ai.ts
│  └─ safety-rules.ts
├─ lookup/
│  ├─ cities.ts
│  ├─ districts.ts
│  ├─ treatment-categories.ts
│  └─ status-options.ts
└─ scenarios/
   ├─ failure-flags.ts
   └─ demo-credentials.ts
```

## 資料模型

### `Clinic`
| 欄位 | 型別 | 說明 |
|---|---|---|
| id | string | 診所 ID |
| name | string | 診所名稱 |
| city | string | 縣市 |
| district | string | 行政區 |
| address | string | 地址 |
| lat | number | 緯度 |
| lng | number | 經度 |
| phone | string | 電話 |
| intro | string | 簡介 |
| businessHours | `BusinessHour[]` | 營業時間 |
| transportInfo | string | 交通資訊 |
| coverImageUrl | string | 封面圖 |
| galleryImageUrls | string[] | 環境照 3-5 張 |
| trustTags | string[] | 信任標籤 |
| reviewCount | number | 評論數 |
| avgRating | number | 平均星等 |

### `Doctor`
| 欄位 | 型別 | 說明 |
|---|---|---|
| id | string | 醫師 ID |
| clinicId | string | 所屬診所 |
| name | string | 姓名 |
| photoUrl | string | 照片 |
| education | string[] | 學歷 |
| experience | string[] | 經歷 |
| specialties | string[] | 專長療程 |
| boardCertifications | string[] | 專科資格 |
| manufacturerCertifications | string[] | 原廠認證 |
| intro | string | 介紹 |
| verified | boolean | demo 驗證狀態 |

### `Treatment`
| 欄位 | 型別 | 說明 |
|---|---|---|
| id | string | 療程 ID |
| clinicId | string | 所屬診所 |
| name | string | 療程名稱 |
| category | string | 類別 |
| isInvasive | boolean | 是否侵入性 |
| directBookingEnabled | boolean | 是否可直接預約 |
| priceMin | number \| null | 價格下限 |
| priceMax | number \| null | 價格上限 |
| pricingNote | string | 價格註記 |
| precautions | string[] | 注意事項 |
| description | string | 說明 |
| updatedAt | string | 修改時間 |

### `Review`
| 欄位 | 型別 | 說明 |
|---|---|---|
| id | string | 評論 ID |
| appointmentId | string | 對應預約 |
| consumerId | string | 使用者 |
| clinicId | string | 診所 |
| rating | number | 1-5 |
| content | string | 心得 |
| tags | string[] | 標籤 |
| createdAt | string | 建立時間 |
| status | `'PUBLISHED' \| 'INELIGIBLE'` | 顯示狀態 |
| platformVerified | boolean | 是否平台內完成療程 |

### `InquiryThread`
| 欄位 | 型別 | 說明 |
|---|---|---|
| id | string | 對話串 ID |
| clinicId | string | 診所 |
| consumerId | string | 使用者 |
| status | `'AI_REPLIED' \| 'PENDING_HUMAN' \| 'HUMAN_REPLIED'` | 對話狀態 |
| createdAt | string | 建立時間 |
| updatedAt | string | 更新時間 |
| convertibleToBooking | boolean | 是否可轉預約 |

### `InquiryMessage`
| 欄位 | 型別 | 說明 |
|---|---|---|
| id | string | 訊息 ID |
| threadId | string | 對話串 |
| senderType | `'CONSUMER' \| 'AI' \| 'STAFF'` | 發送者 |
| content | string | 內容 |
| createdAt | string | 時間 |
| safetyFlag | boolean | 是否命中安全規則 |

### `Appointment`
| 欄位 | 型別 | 說明 |
|---|---|---|
| id | string | 預約 ID |
| consumerId | string | 使用者 |
| clinicId | string | 診所 |
| treatmentId | string | 療程 |
| appointmentType | `'DIRECT' \| 'MANUAL_REQUEST'` | 直接預約 / 人工請求 |
| requestedDate | string \| null | 使用者選擇日期 |
| requestedTimeSlot | string \| null | 時段 |
| preferredDateNote | string \| null | 人工預約偏好 |
| status | `'PENDING' \| 'CONFIRMED' \| 'NEEDS_INFO' \| 'CANCELLED' \| 'COMPLETED' \| 'NO_SHOW'` | 預約狀態 |
| reminderPreview | string[] | demo 通知 |
| createdAt | string | 建立時間 |
| updatedAt | string | 更新時間 |
| reviewEligibleUntil | string \| null | 評論期限 |

### `PersonalAiSuggestedQuestion`
| 欄位 | 型別 | 說明 |
|---|---|---|
| id | string | 題目 ID |
| text | string | 建議問題 |
| category | string | 類別 |

### `ClinicFaq`
| 欄位 | 型別 | 說明 |
|---|---|---|
| id | string | FAQ ID |
| clinicId | string | 診所 |
| question | string | 問題 |
| answer | string | 回答 |
| escalationKeywords | string[] | 轉人工關鍵字 |
| requiredPrecheckFields | string[] | 必問欄位 |

## 初始資料量
- 診所：6 間
- 醫師：12 位（每間 2 位）
- 療程：約 30 筆（每間 4-6 筆）
- 評論：30 則（每間 5 則）
- 平台個人 AI 建議問題：10 題
- 診所 FAQ：48 題（每間 8 題）
- 聊聊 threads：18 組（每間 3 組）
- 預約：20 筆
- 個人中心：
  - 我的預約：5 筆
  - 我的聊聊：3 筆
  - 我的評論：2 筆

## 狀態變化方式
### 基礎原則
- `seed data` 不直接改寫
- 所有互動結果寫入 browser-side overlay
- 顯示資料 = `seed + overlay merge result`

### overlay key 建議
- `medstar_demo_auth_consumer`
- `medstar_demo_auth_clinic`
- `medstar_demo_appointments`
- `medstar_demo_threads`
- `medstar_demo_reviews`
- `medstar_demo_clinic_profile_overrides`
- `medstar_demo_doctor_overrides`
- `medstar_demo_treatment_overrides`
- `medstar_demo_faq_overrides`

### merge 規則
- 以 `id` 為 merge key
- overlay 優先於 seed
- soft delete 以 `archived: true` 標記，不從原 seed 刪除
- 若 overlay 不存在，回退 seed

# 驗證 / 權限 / Session Flow

Next.js 官方將 auth 拆成三件事：Authentication、Session Management、Authorization。本 prototype 僅實作 demo 等級版本，用於路由與畫面 flow 驗證，不代表正式安全方案。([nextjs.org](https://nextjs.org/docs/app/guides/authentication))

## 角色
- `guest`
- `consumer`
- `clinic`

## 進入條件
### 訪客可進入
- `/`
- `/login`
- `/terms`
- `/privacy`
- `/clinics`
- `/clinics/[clinicId]`
- `/clinic/login`

### 消費者需登入
- `/ai`
- `/clinics/[clinicId]/chat`
- `/booking/[clinicId]/[treatmentId]`
- `/my`
- `/my/appointments`
- `/my/chats`
- `/my/reviews`

### 診所需登入
- `/clinic/dashboard`
- `/clinic/profile`
- `/clinic/doctors`
- `/clinic/treatments`
- `/clinic/faq`
- `/clinic/appointments`
- `/clinic/chats`

## 驗證條件
### 消費者
- 手機號碼格式：`09xxxxxxxx`
- OTP：固定 demo code `123456`
- 條款勾選為必填
- OTP 倒數 60 秒
- 最多連續錯誤 3 次，鎖定 5 分鐘（demo）

### 診所
- 使用 `demo-credentials.ts` 中預設帳密
- 成功登入後建立 clinic demo session

## 失敗條件
### 消費者
- 手機格式錯誤
- OTP 錯誤
- OTP 過期
- 條款未勾選
- 嘗試次數超限

### 診所
- 帳號不存在
- 密碼錯誤

## 過期條件
- 30 分鐘無操作視為過期
- 關閉瀏覽器 / 分頁後 consumer session 視為失效
- 因 prototype 採 demo session，server 端只能做存在性檢查，精確 inactivity 由 client hydration guard 補強

## route protection 規則
- 使用 `src/proxy.ts` 判斷 cookie 中的 demo role/session presence
- 對保護路由做 redirect：
  - consumer routes → `/login?next=...`
  - clinic routes → `/clinic/login?next=...`
- client hydration 後再次校驗：
  - role 是否正確
  - session 是否過期
  - local session payload 是否存在

## 重新登入條件
- OTP 過期
- session 過期
- role mismatch
- client hydration 發現 cookie 與 session payload 不一致
- demo store reset

## demo 做法
### session storage / cookie
- consumer：
  - session payload 存於 `sessionStorage`
  - `medstar_demo_consumer=1` session cookie
- clinic：
  - session payload 存於 `sessionStorage`
  - `medstar_demo_clinic=<clinicId>` session cookie
- last activity timestamp 存於 `sessionStorage`

### 風險
- cookie 非 httpOnly
- client 可讀
- 可被手動竄改
- 不可視為正式 auth

## 正式產品未來應如何替換
- 真實 OTP provider
- server-side session issuance
- httpOnly + secure + sameSite cookies
- server authorization 檢查
- 後端 ACL / RBAC
- server audit logs
- 敏感資源以 token / signed URLs 控制
- 預期表單錯誤改以 server-returned expected errors 處理，而非前端自行猜測；官方文件亦建議 expected errors 應建模為 return values，而非 throw uncaught exceptions。([nextjs.org](https://nextjs.org/docs/app/getting-started/error-handling))

# 狀態與互動規格

## 表單狀態
所有表單必須有以下狀態：
- `idle`
- `dirty`
- `validating`
- `submitting`
- `success`
- `error`

### 表單共通規則
- submit 中按鈕 disabled
- 必填欄位於 blur 與 submit 時驗證
- 錯誤訊息顯示在欄位下方與表單頂部摘要區
- submit 失敗不清空已輸入資料
- 成功後顯示成功提示與 next action

## 清單狀態
適用頁面：
- 搜尋結果
- 我的預約
- 我的聊聊
- 我的評論
- 診所預約管理
- 診所聊天管理
- 醫師列表
- 療程列表
- FAQ 列表

### 必備狀態
- loading skeleton
- empty state
- partial-empty（例如某個 filter 下無資料）
- error state
- loaded state

## 篩選 / 排序
### 搜尋篩選規則
- filter 為 AND 關係
- 多選認證 / 醫師標籤可為 OR within same group
- price 篩選採區間交集判斷
- 無效 query 值忽略

### 搜尋排序規則
本版 prototype 不使用真正隨機排序，避免 QA 不穩定。採以下穩定排序：
1. 篩選符合度
2. 療程符合度
3. 認證 / 醫師條件符合度
4. 資料完整度
5. 地理距離（若有 city / district）
6. 穩定 tie-break（clinicId hash）

### 不得出現
- 付費競價排序
- 最低價優先排序
- 未標示的廣告置頂

## 儲存 / 更新
### demo CRUD 共通規則
- 更新寫入 overlay store
- 成功後更新列表與 detail
- 顯示 `最後更新時間`
- 不做 optimistic delete hard remove
- 只做 soft archive / soft delete

## 錯誤提示
- 欄位級錯誤：欄位下方
- 表單級錯誤：表單頂部 alert
- 頁面級錯誤：頁面主體中顯示 error block
- action 級錯誤：toast + inline message

## 成功提示
- 儲存成功：綠色 toast + inline timestamp
- 預約送出成功：成功卡片 + 導向我的預約 CTA
- 聊天送出成功：新訊息進入 thread
- 評論送出成功：卡片移至已評論區

## 重複提交處理
- submit 中按鈕 disabled
- 以本地 request token 去重
- 使用 Enter 發送聊天時需避免重複觸發兩次送出
- OTP resend 倒數未結束不可重送

## timeout / failure UI 行為
### demo timeout 模擬
- 所有互動 submit action 預設延遲 400-800ms
- 若 `failure flag` 被打開，回傳 deterministic failure

### failure flag
- `FORCE_LOGIN_FAIL`
- `FORCE_BOOKING_FAIL`
- `FORCE_CHAT_FAIL`
- `FORCE_SAVE_FAIL`

### UI 行為
- 顯示明確錯誤訊息
- 保留使用者輸入
- 提供 retry
- 不 silently fail

# RWD / UX / Accessibility 規格

## mobile first 要求
- 以 375px 寬度為主要起始設計
- 桌機版為擴充，不可先桌機後硬縮
- 搜尋頁手機需支援 sticky filter trigger
- 診所詳情頁手機需支援 sticky bottom CTA
- 聊天頁手機需支援輸入區固定底部

## 文字層級
- H1：首頁 / 詳情頁主標
- H2：主要區塊標題
- H3：子模組標題
- body：14-16px
- 輔助說明：12-14px
- 醫療風險 / 免責聲明不得小於 12px

## 點擊區域
- 所有主要按鈕 / chips / tabs 最小點擊區域 44x44px
- 卡片整塊可點時，需清楚 hover / focus 樣式
- 地圖 pin 在 mobile 不得小於 32x32px 點擊區

## 對比與可讀性
- 文字與背景需維持可讀性
- 價格聲明、侵入性標示、安全提示不可用過淡灰色
- 圖片上若疊文字需加遮罩

## 狀態不能只靠顏色
- 預約狀態除顏色外，需有文字 badge
- 聊天狀態除顏色外，需有 icon / label
- 表單錯誤除紅色外，需有文字說明

## 表單錯誤可辨識
- 欄位錯誤需與 label 關聯
- submit 後需自動聚焦第一個錯誤欄位
- OTP / 密碼錯誤需有 aria-live 區塊播報

## 窄螢幕 / 長內容 / 多資料量時的處理
- 搜尋結果卡片在 mobile 採單欄
- 醫師長介紹預設截斷，可展開
- 評論長文預設截斷 4 行
- 表格型資料在 mobile 改卡片化
- dashboard 卡片在 mobile 採 1 欄、tablet 2 欄、desktop 4 欄
- FAQ / 列表資料超過一定量時需支援捲動容器或分段顯示

## 其他可及性要求
- 所有圖片需有 alt
- 對話新訊息區應使用適當 aria-live
- dialog / drawer 開啟後需鎖 focus
- Esc 可關閉非破壞性 modal
- 鍵盤可操作 tabs、chips、drawer close

# 錯誤與例外處理

## 空值
- 診所沒有環境照 → 顯示 placeholder，不隱藏整個區塊
- 醫師沒有原廠認證 → 顯示 `未提供`
- 療程沒有價格 → 顯示 `需評估後報價`
- 評論為 0 → 顯示空狀態
- 我的預約 / 我的聊聊 / 我的評論為 0 → 顯示空狀態 CTA

## 錯誤輸入
- 手機格式錯誤
- OTP 非 6 碼
- 預算區間 `min > max`
- 評論內容超過字數上限
- 醫師管理必填欄位缺漏
- 療程價格區間錯誤

## 權限不足
- 訪客進入保護頁 → redirect login
- consumer 進入 clinic route → redirect clinic login
- clinic 進入 consumer protected route → redirect `/`
- role mismatch 時顯示說明性提示

## 狀態過期
- session 過期：
  - 清 session
  - 顯示 `登入已逾時，請重新登入`
  - 帶回 `next`
- OTP 過期：
  - 顯示 `驗證碼已過期，請重新發送`

## 重複提交
- OTP resend 防重
- 聊天發送防重
- 預約送出防重
- 評論送出防重

## 大量資料
- 搜尋結果過多時：
  - 頁面不使用一次性全部圖片 lazy hydration
  - 卡片列表可先顯示前 N 筆，保留查看更多
- 聊天訊息過多時：
  - 預設顯示最近 50 則
  - 載入更早訊息按需展開

## timeout
- 所有 demo actions 需支援 timeout UI
- 超過 timeout 顯示 `系統忙碌，請稍後再試`
- 不可無限 spinner

## API failure
本版無真 API，但 demo service failure 視同 API failure：
- 顯示 error toast
- 保留 local form state
- 允許 retry

## mock data 無資料
- `clinicId` 不存在 → `notFound()`
- `treatmentId` 不存在 → `notFound()`
- 某 clinic 沒 FAQ / 沒醫師 / 沒療程時，頁面仍要可渲染

## 與 Spot / PRD 直接相關的 corner cases
1. **侵入性療程不可直接預約**
   - 若 user 從 query 強行進入 direct flow，頁面自動降級成人工預約請求模式
2. **非侵入性療程但時段為空**
   - 顯示「需人工協助安排」，不讓流程壞掉
3. **AI 越界問題**
   - 命中診斷、療效保證、處方、最佳醫師推薦等關鍵字時，改輸出安全回覆
4. **診所聊聊高風險問題**
   - 立即轉 `PENDING_HUMAN`
5. **評論資格不符**
   - 顯示不可評論原因：
     - 未完成療程
     - 已超過期限
     - 已評論
6. **搜尋 query 被手動改壞**
   - 不報錯白屏，回退到安全預設
7. **admin soft delete 醫師 / 療程後前台引用**
   - 前台略過 archived 項目
8. **圖片上傳**
   - 僅支援 JPG / PNG / WEBP，限制 5MB
   - 失敗僅顯示本地驗證錯誤，不嘗試真上傳

# 測試掛鉤需求

## 哪些邏輯適合 Unit Test
- `parseSearchFilters`
- `applySearchFilters`
- `rankClinics`
- `getBookingModeByTreatment`
- `canReviewAppointment`
- `getAllowedAppointmentTransitions`
- `matchAiSafetyRules`
- `matchClinicFaqOrEscalate`
- `mergeSeedWithOverlay`
- `validateTaiwanMobilePhone`
- `validatePriceRange`
- `isSessionExpired`

## 哪些流程適合 Integration Test
- OTP login flow
- 搜尋條件改變 → query 更新 → 結果更新
- 診所詳情頁 CTA 導向正確
- 聊天送出 → AI 回覆 / 轉人工
- 預約送出 → 我的預約更新
- 診所後台編輯資料 → 前台顯示更新
- 預約狀態變更 → dashboard 指標更新

## 哪些 user journey 應由 E2E 驗證
1. 訪客從首頁進入搜尋 → 詳情頁 → 被要求登入 → 完成登入 → 成功預約
2. 已登入消費者進入個人 AI → 問一般問題 → 問高風險問題 → 被導向安全回覆
3. 使用者進入診所聊聊 → FAQ 問題由 AI 回答 → 高風險問題轉人工
4. 診所登入 → 查看待人工對話 → 人工回覆 → consumer 端 thread 狀態更新
5. 診所登入 → 修改療程價格 → consumer detail page 顯示新價格
6. 已完成療程使用者進入我的評論 → 成功送出評論

## 哪些 UI / 文案 / RWD 要留給 Manual QA
- 首頁首屏是否能 3 秒內理解兩條主路徑
- 醫療免責聲明是否清楚
- 侵入性 / 非侵入性 CTA 是否不混淆
- 手機版 sticky CTA 是否遮擋內容
- 地圖 / 列表切換的觸控體驗
- 長文 / 多圖 / 無圖 / 無價格等資料缺漏狀況
- 繁體中文用詞一致性

## 哪些 edge cases 必須被測
- OTP 錯 3 次鎖定
- session 過期自動登出
- 非侵入性療程無時段
- 侵入性療程強制 direct route
- review 不符合資格
- 搜尋條件全空 / 全滿 / 無效 query
- admin 將療程 archive 後 consumer route 行為
- force failure flags 開啟時 UI 恢復與 retry 行為

# 部署與環境規格（高層）

官方 Vercel 文件指出：Git integration 會對每次 branch push 建立 Preview Deployment，對 production branch 的最新變更建立 Production Deployment；GitHub integration 會提供 Preview Deployment URLs；Preview environment variables 套用於非 production branches。([vercel.com](https://vercel.com/docs/git))

## GitHub repo 前提
- 單一 repo 管理 MedStar prototype
- 必須啟用 PR workflow
- `main` 為 production branch
- 禁止直接 push `main`

## branch / preview / production 基本邏輯
- `feature/*`：開發 branch
- `release/*`：可選
- PR 開到 `main` 時建立 Preview Deployment
- merge `main` 後觸發 Production Deployment

## Vercel 部署假設
- 綁定 GitHub repo
- 以 Node.js server 方式部署 Next.js App Router
- 不使用 static export
- Preview 與 Production 分離環境變數
- prototype 可無外部 secrets，但須保留 env 結構

## 最低 CI/CD 要求
每次 PR 至少需通過：
1. install
2. typecheck
3. lint
4. build
5. unit tests
6. 最低限度 E2E smoke（可在 Preview 上跑）

## 建議環境變數
### Development
- `NEXT_PUBLIC_APP_ENV=development`

### Preview
- `NEXT_PUBLIC_APP_ENV=preview`

### Production
- `NEXT_PUBLIC_APP_ENV=production`

### demo flags
- `NEXT_PUBLIC_DEMO_MODE=true`
- `NEXT_PUBLIC_FORCE_LOGIN_FAIL=false`
- `NEXT_PUBLIC_FORCE_BOOKING_FAIL=false`
- `NEXT_PUBLIC_FORCE_CHAT_FAIL=false`
- `NEXT_PUBLIC_FORCE_SAVE_FAIL=false`

# 不做事項

- 不做真實 API 與資料庫
- 不做真實 OTP
- 不做真實 AI
- 不做真實地圖底圖 / 定位 / 導航
- 不做真實簡訊 / Email / LINE 通知
- 不做正式檔案上傳儲存
- 不做正式資安機制
- 不做正式後台 RBAC
- 不做平台管理員後台
- 不做診所通知模板獨立頁
- 不做診所評論管理頁
- 不做個人帳號設定完整頁
- 不做論壇 / 社群 / 收藏 / 最近瀏覽 / 推薦
- 不做 HIS / EMR / 排班系統串接
- 不做金流 / 電商 / 物流
- 不做最低價比較與競價排序
- 不做完整醫療診斷與治療建議

# 假設與待確認事項

1. **本版以 prototype 為主，不以正式 MVP 串接為交付目標。**
2. **非侵入性療程在 prototype 中視為可直接預約；若未來業務希望診所可自行關閉 direct booking，需於 implementation plan 明確拍板。**
3. **侵入性療程一律不可直接預約。**
4. **診所通知模板管理頁、評論管理頁、帳號設定頁，本版不獨立實作，僅保留資料模型與未來擴充空間。**
5. **地圖使用 mock 底圖與 pin overlay，不採真地圖服務。**
6. **消費者 AI 圖片分析僅做本地預覽與 mock 回覆，不保留正式檔案。**
7. **診所圖片 / 醫師證明上傳僅做前端 demo，不保證 refresh 後仍保留原始檔案。**
8. **診所登入暫不做子帳號與多人權限。**
9. **評論採送出後不可再編輯，避免 prototype 增加狀態複雜度。**
10. **搜尋排序採穩定 deterministic 邏輯，不做真隨機打散，以利 QA。**
11. **所有時間、通知、AI 回覆、status 皆以 mock 規則模擬。**
12. **若正式產品要落地，需重新設計 server auth、圖片治理、資料稽核與 AI 安全鏈路。**

# 給 Build / Test 的交接備註

## 哪些地方 build 階段不能自行超做
- 不可自行加入收藏、推薦、最近瀏覽
- 不可自行加入真實 map SDK
- 不可自行加入真實 AI SDK
- 不可自行加論壇 / 評論互動 / like 功能
- 不可把侵入性療程改成可直接預約
- 不可把搜尋排序改成價格或廣告優先
- 不可擴成正式 auth / 後端架構後再反向綁死前端 API

## 哪些技術決策在 implementation plan 要先拍板
1. `src/` 與 route-thin 結構是否完全依本 spec 落地
2. demo overlay 採 React Context 或輕量 state library
3. mock map 底圖呈現方式（SVG / 靜態圖 / CSS canvas）
4. doctor / clinic 圖片 demo 編輯形式（preset library vs local preview）
5. E2E 工具（建議 Playwright）與 unit 工具（建議 Vitest）
6. failure flags 觸發方式（env only 或 dev panel）
7. session expiry 的精確實作細節

## 哪些規格 testing plan 必須優先覆蓋
1. consumer / clinic route protection
2. OTP demo login 失敗、過期、重發、鎖定
3. 搜尋 filter + URL + 結果一致性
4. 診所詳情頁的侵入性 / 非侵入性 CTA 分流
5. 個人 AI 安全邊界
6. 診所聊聊 AI → 人工轉接規則
7. 預約合法狀態流轉
8. 評論資格判斷
9. dashboard 指標與 underlying mock state 一致
10. failure flags 下的錯誤恢復與資料保留