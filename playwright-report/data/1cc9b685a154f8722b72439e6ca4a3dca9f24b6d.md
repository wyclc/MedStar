# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke.spec.ts >> J5: 可以正常預約非侵入性療程
- Location: src/e2e/smoke.spec.ts:43:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('text=選擇日期')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('text=選擇日期')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - banner [ref=e3]:
      - generic [ref=e4]: 此為 Prototype Demo 版本，所有資料均為模擬測試用
      - generic [ref=e5]:
        - link "MedStar" [ref=e6] [cursor=pointer]:
          - /url: /
        - navigation [ref=e7]:
          - link "找診所" [ref=e8] [cursor=pointer]:
            - /url: /clinics
          - link "問 AI" [ref=e9] [cursor=pointer]:
            - /url: /ai
          - link "個人中心" [ref=e10] [cursor=pointer]:
            - /url: /my
          - link "登入" [ref=e11] [cursor=pointer]:
            - /url: /login
    - main [ref=e12]:
      - generic [ref=e13]: 找不到對應的診所或療程
    - contentinfo [ref=e14]:
      - generic [ref=e15]:
        - generic [ref=e16]:
          - generic [ref=e17]:
            - heading "消費者" [level=4] [ref=e18]
            - list [ref=e19]:
              - listitem [ref=e20]:
                - link "找診所" [ref=e21] [cursor=pointer]:
                  - /url: /clinics
              - listitem [ref=e22]:
                - link "問 AI" [ref=e23] [cursor=pointer]:
                  - /url: /ai
              - listitem [ref=e24]:
                - link "個人中心" [ref=e25] [cursor=pointer]:
                  - /url: /my
          - generic [ref=e26]:
            - heading "診所" [level=4] [ref=e27]
            - list [ref=e28]:
              - listitem [ref=e29]:
                - link "診所後台" [ref=e30] [cursor=pointer]:
                  - /url: /clinic/login
          - generic [ref=e31]:
            - heading "關於" [level=4] [ref=e32]
            - list [ref=e33]:
              - listitem [ref=e34]:
                - link "服務條款" [ref=e35] [cursor=pointer]:
                  - /url: /terms
              - listitem [ref=e36]:
                - link "隱私政策" [ref=e37] [cursor=pointer]:
                  - /url: /privacy
        - generic [ref=e38]: © 2026 MedStar. Prototype Demo — 所有資料為模擬用途。
  - link "⟳ Reset Demo" [ref=e40] [cursor=pointer]:
    - /url: /reset
  - alert [ref=e41]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.beforeEach(async ({ page }) => {
  4  |   // 透過重置頁面清理所有 local storage
  5  |   await page.goto('/reset');
  6  |   await page.waitForURL('http://localhost:3000/');
  7  | });
  8  | 
  9  | test('J1: 首頁載入與基本搜尋流程可以正常運作', async ({ page }) => {
  10 |   await page.goto('/');
  11 |   await expect(page.locator('h1').first()).toContainText(/MedStar/);
  12 |   
  13 |   // 切換到搜尋頁面
  14 |   await page.click('text=🔍 找診所');
  15 |   await expect(page).toHaveURL(/.*\/clinics/);
  16 |   await expect(page.locator('text=篩選條件')).toBeVisible();
  17 | });
  18 | 
  19 | test('J2: 診所詳情頁面渲染正常（含評論、醫師）', async ({ page }) => {
  20 |   await page.goto('/clinics/clinic-001');
  21 |   await expect(page.locator('h1').filter({ hasText: '星光美學診所' })).toBeVisible();
  22 |   await expect(page.locator('text=專業醫師團隊')).toBeVisible();
  23 |   await expect(page.locator('text=真實評價')).toBeVisible();
  24 | });
  25 | 
  26 | test('J3: 未登入狀態進入AI需轉跳登入', async ({ page }) => {
  27 |   await page.goto('/ai');
  28 |   await expect(page).toHaveURL(/.*\/login\?next=%2Fai/);
  29 |   await expect(page.locator('h1').filter({ hasText: '登入 MedStar' })).toBeVisible();
  30 | });
  31 | 
  32 | test('J4: 進行登入可正確通過', async ({ page }) => {
  33 |   await page.goto('/login');
  34 |   await page.fill('input[type="tel"]', '0912345678');
  35 |   await page.click('button:has-text("發送驗證碼")');
  36 |   // 模擬 OTP
  37 |   await page.fill('input[placeholder="請輸入 6 位數驗證碼"]', '123456');
  38 |   await page.check('input[type="checkbox"]');
  39 |   await page.click('button:has-text("登入")');
  40 |   await expect(page).toHaveURL('http://localhost:3000/');
  41 | });
  42 | 
  43 | test('J5: 可以正常預約非侵入性療程', async ({ page }) => {
  44 |   // 先登入
  45 |   await page.goto('/login');
  46 |   await page.fill('input[type="tel"]', '0912345678');
  47 |   await page.click('button:has-text("發送驗證碼")');
  48 |   await page.fill('input[placeholder="請輸入 6 位數驗證碼"]', '123456');
  49 |   await page.check('input[type="checkbox"]');
  50 |   await page.click('button:has-text("登入")');
  51 |   
  52 |   // 直接前往預約特定項目（假設 treatment-001 為皮秒雷射）
  53 |   await page.goto('/booking/clinic-001/treatment-001');
> 54 |   await expect(page.locator('text=選擇日期')).toBeVisible();
     |                                           ^ Error: expect(locator).toBeVisible() failed
  55 | });
  56 | 
  57 | test('J6: 診所後台可以順利登入查看', async ({ page }) => {
  58 |   await page.goto('/clinic/login');
  59 |   await page.fill('input[placeholder="admin"]', 'clinic001');
  60 |   await page.fill('input[type="password"]', 'demo1234');
  61 |   await page.click('button:has-text("登入後台")');
  62 |   
  63 |   await expect(page).toHaveURL(/.*\/clinic/);
  64 |   await expect(page.locator('text=營運總覽 Dashboard')).toBeVisible();
  65 | });
  66 | 
```