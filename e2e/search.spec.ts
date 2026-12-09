import { test, expect } from '@playwright/test';

test('検索ページで Pagefind UI が表示される', async ({ page }) => {
  await page.goto('/search');
  await expect(page.getByRole('heading', { name: 'Search' })).toBeVisible();
  await expect(page.locator('.pagefind-ui')).toBeVisible();
});

test('キーワードで検索結果が得られる', async ({ page }) => {
  await page.goto('/search');
  await page.getByRole('combobox', { name: '検索' }).fill('home');
  await expect(page.getByRole('option').first()).toBeVisible({ timeout: 10_000 });
});

test('ダークモード時に Pagefind UI のダーク色が適用される', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/search');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const bg = await page.locator('.pagefind-ui').evaluate((el) =>
    getComputedStyle(el).getPropertyValue('--pagefind-ui-background').trim(),
  );
  expect(bg).not.toBe('');
});
