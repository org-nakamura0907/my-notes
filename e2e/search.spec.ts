import { expect, test } from '@playwright/test';

test('検索ページで Pagefind UI が表示される', async ({ page }) => {
  await page.goto('search');
  await expect(page.getByRole('heading', { name: 'Search' })).toBeVisible();
  await expect(page.getByRole('searchbox', { name: 'このサイトを検索' })).toBeVisible();
});

test('キーワードで検索結果が得られ、ノートに遷移できる', async ({ page }) => {
  await page.goto('search');
  await page.getByRole('searchbox', { name: 'このサイトを検索' }).fill('chmod');
  const result = page.locator('pagefind-results').getByRole('link', {
    name: 'Linux入門と基本コマンド',
  });
  await expect(result).toBeVisible({ timeout: 10_000 });
  await result.click();
  await expect(page).toHaveURL(/\/notes\/linux-basics-and-commands/);
});

test('カテゴリと形式で絞り込める', async ({ page }) => {
  await page.goto('search');
  await expect(page.locator('pagefind-filter-dropdown[filter="カテゴリ"]')).toBeVisible();
  await expect(page.locator('pagefind-filter-dropdown[filter="形式"]')).toBeVisible();
});

test('ダークモード時に Pagefind UI のダーク色が適用される', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('search');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('html')).toHaveAttribute('data-pf-theme', 'dark');
  const bg = await page
    .locator('pagefind-input')
    .evaluate((el) => getComputedStyle(el).getPropertyValue('--pf-background').trim());
  expect(bg).toBe('#1a1a1a');
});

test('スマホ幅で検索結果が横にはみ出さない', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('search');
  await page.getByRole('searchbox', { name: 'このサイトを検索' }).fill('chmod');
  await expect(page.locator('pagefind-results').getByRole('link').first()).toBeVisible({
    timeout: 10_000,
  });
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
});

for (const [label, viewport] of [
  ['PC 幅（通常のスライド表示）', { width: 1200, height: 800 }],
  ['スマホ幅（スクロール表示）', { width: 390, height: 844 }],
] as const) {
  test(`${label}で検索結果の見出しから該当スライドに遷移できる`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('search');
    await page.getByRole('searchbox', { name: 'このサイトを検索' }).fill('chmod');
    // 見出し単位の検索結果（ページ内の #chmod へのリンク）
    await page.locator('pagefind-results a[href$="#chmod"]').click();
    await expect(page).toHaveURL(/\/notes\/linux-basics-and-commands/);
    await expect(page.locator('h2#chmod')).toBeInViewport();
  });
}
