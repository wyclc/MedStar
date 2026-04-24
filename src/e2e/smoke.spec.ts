import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  // 透過重置頁面清理所有 local storage
  await page.goto('/reset');
  await page.waitForURL('http://localhost:3000/');
});

test('J1: 首頁載入與基本搜尋流程可以正常運作', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1').first()).toContainText(/MedStar/);
  
  // 切換到搜尋頁面
  await page.click('text=🔍 找診所');
  await expect(page).toHaveURL(/.*\/clinics/);
  await expect(page.locator('text=篩選條件')).toBeVisible();
});

test('J2: 診所詳情頁面渲染正常（含評論、醫師）', async ({ page }) => {
  await page.goto('/clinics/clinic-001');
  await expect(page.locator('h1').filter({ hasText: '星光美學診所' })).toBeVisible();
  await expect(page.locator('text=專業醫師團隊')).toBeVisible();
  await expect(page.locator('text=真實評價')).toBeVisible();
});

test('J3: 未登入狀態進入AI需轉跳登入', async ({ page }) => {
  await page.goto('/ai');
  await expect(page).toHaveURL(/.*\/login\?next=%2Fai/);
  await expect(page.locator('h1').filter({ hasText: '登入 MedStar' })).toBeVisible();
});

test('J4: 進行登入可正確通過', async ({ page }) => {
  await page.goto('/login');
  await page.fill('input[type="tel"]', '0912345678');
  await page.click('button:has-text("發送驗證碼")');
  // 模擬 OTP
  await page.fill('input[placeholder="請輸入 6 位數驗證碼"]', '123456');
  await page.check('input[type="checkbox"]');
  await page.click('button:has-text("登入")');
  await expect(page).toHaveURL('http://localhost:3000/');
});

test('J5: 可以正常預約非侵入性療程', async ({ page }) => {
  // 先登入
  await page.goto('/login');
  await page.fill('input[type="tel"]', '0912345678');
  await page.click('button:has-text("發送驗證碼")');
  await page.fill('input[placeholder="請輸入 6 位數驗證碼"]', '123456');
  await page.check('input[type="checkbox"]');
  await page.click('button:has-text("登入")');
  
  // 直接前往預約特定項目（假設 treatment-001 為皮秒雷射）
  await page.goto('/booking/clinic-001/treatment-001');
  await expect(page.locator('text=選擇日期')).toBeVisible();
});

test('J6: 診所後台可以順利登入查看', async ({ page }) => {
  await page.goto('/clinic/login');
  await page.fill('input[placeholder="admin"]', 'clinic001');
  await page.fill('input[type="password"]', 'demo1234');
  await page.click('button:has-text("登入後台")');
  
  await expect(page).toHaveURL(/.*\/clinic/);
  await expect(page.locator('text=營運總覽 Dashboard')).toBeVisible();
});
