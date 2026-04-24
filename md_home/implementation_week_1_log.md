# Week 1 實作週誌 (Implementation Log)

## 1. 本週目標
建立可供所有後續開發依賴的技術基礎設施，包含專案結構、型別定義、mock data、demo session 機制、route guard。

## 2. 本週完成項目
- [x] Next.js App Router 專案初始化 (`npx create-next-app` + TypeScript + Tailwind)
- [x] `src/` 完整目錄結構建立
- [x] Domain types 定義 (`src/types/index.ts`)
- [x] 所有 mock seed data 撰寫 (6 診所 / 12 醫師 / 30 療程 / 30 評論 / 48 FAQ / 18 聊聊 / 20 預約 / 消費者 / Dashboard 統計)
- [x] AI mock 回覆規則與安全邊界定義 (`src/mocks/ai/`)
- [x] Lookup data (`src/mocks/lookup/`)
- [x] Demo credentials (`src/mocks/scenarios/`)
- [x] Demo session 機制與 React hooks (`src/lib/demo-session/`, `src/hooks/use-session.ts`)
- [x] Overlay store 與 merge utility (`src/lib/demo-store/`)
- [x] Route gating (`src/proxy.ts` 取代原定 `middleware.ts`)
- [x] Core lib 函式 (Validators, Formatters, Safety rules)
- [x] Shared UI 元件骨架 (`Button`, `Card`, `Badge`, `EmptyState`, `Toast` 等)
- [x] Layout 元件 (`Header`, `Footer`, `MobileNav`)
- [x] Vitest 設定與 `lib/` Unit Tests (24 個 tests 全部通過)

*(註：GitHub Repo 和 Vercel 綁定屬於手動流程外項目，本 Agent 專注於 Codebase 建立)*

## 3. 實際修改的檔案清單
- `package.json` (加入 `vitest`, `typecheck` scripts)
- `vitest.config.ts` [NEW]
- `src/types/index.ts` [NEW]
- `src/mocks/seeds/clinics.ts` [NEW]
- `src/mocks/seeds/doctors.ts` [NEW]
- `src/mocks/seeds/treatments.ts` [NEW]
- `src/mocks/seeds/reviews.ts` [NEW]
- `src/mocks/seeds/clinic-faqs.ts` [NEW]
- `src/mocks/seeds/threads.ts` [NEW]
- `src/mocks/seeds/appointments.ts` [NEW]
- `src/mocks/seeds/users.ts` [NEW]
- `src/mocks/seeds/dashboard.ts` [NEW]
- `src/mocks/ai/personal-ai.ts` [NEW]
- `src/mocks/ai/clinic-ai.ts` [NEW]
- `src/mocks/lookup/index.ts` [NEW]
- `src/mocks/scenarios/demo-credentials.ts` [NEW]
- `src/lib/demo-session/index.ts` [NEW]
- `src/lib/demo-store/index.ts` [NEW]
- `src/lib/validators/index.ts` [NEW]
- `src/lib/safety/index.ts` [NEW]
- `src/lib/formatters/index.ts` [NEW]
- `src/lib/constants/index.ts` [NEW]
- `src/hooks/use-session.ts` [NEW]
- `src/components/ui/index.tsx` [NEW]
- `src/components/feedback/index.tsx` [NEW]
- `src/components/layout/index.tsx` [NEW]
- `src/app/layout.tsx` [NEW]
- `src/app/(consumer)/layout.tsx` [NEW]
- `src/app/(consumer)/page.tsx` [NEW]
- `src/app/not-found.tsx` [NEW]
- `src/app/global-error.tsx` [NEW]
- `src/proxy.ts` [NEW]
- `src/tests/unit/validators.test.ts` [NEW]
- `src/tests/unit/safety.test.ts` [NEW]
- `src/tests/unit/formatters.test.ts` [NEW]

## 4. Blocking prerequisites
無。

## 5. 偏離計畫之處
- **Next.js 16 Middleware 改名**：因 `Next.js 16.2.4` 對 `middleware.ts` 顯示 **deprecated** 警告（應改為 `proxy.ts` 並 export `proxy` function），已將原定的 `middleware.ts` 依據官方文件更改為 `proxy.ts` 以符合最新規範。此偏離有利於減少 build warning 且完全符合框架規範。
- **Vitest 環境降級**：`jsdom` 環境與目前 Node 版本略有 ESM import 問題，考量本次 Week 1 的 Unit Tests 均為純邏輯（lib 函數）無需 DOM 環境，已將 `vitest.config.ts` 的 environment 改為 `node`，測試皆順利通過。

## 6. 已執行的檢查
- [x] **Lint**: `npm run lint` 通過。
- [x] **Build**: `npm run build` 成功 (Next.js Turbopack, TS 無編譯錯誤)。
- [x] **Test**: `npm run test` (Vitest, 3 個 suites, 共 24 條 rules) 100% 通過。

## 7. 目前已知問題 / 待下週處理項目
- 目前首頁 (`/app/(consumer)/page.tsx`) 僅放置 `Hero CTA` placeholder，設計與詳細 UI 需於 Week 2 (公開頁面實作) 補齊。
- Map 技術方案尚未真正寫成 UI component (預計於 Week 2 實現 `MockMapCanvas`)。

## 8. 建議下一個 agent 接手時先看哪些檔案
1. `src/types/index.ts` — 了解所有的 Data Models。
2. `src/lib/demo-store/index.ts` — 了解接下來實作 CRUD 與表單時，如何寫入與讀取持久化的 Demo State。
3. `src/components/ui/index.tsx` — 了解基礎的 UI component 用法 (如 `Button`, `Card` 等)。
4. `src/proxy.ts` — 確認接下來若要增加保護路由的規則如何更新。
