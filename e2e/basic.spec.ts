import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// baseURL はベースパス付き（playwright.config.ts）。先頭に `/` を付けずに相対パスで指定する

test('トップページが表示される', async ({ page }) => {
  await page.goto('');
  await expect(page.getByRole('heading', { level: 1, name: 'my-notes' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'カテゴリ' })).toBeVisible();
  await expect(page.getByRole('heading', { name: '最近の更新' })).toBeVisible();
});

test('存在しないパスは 404 を返す', async ({ page }) => {
  const response = await page.goto('this-page-does-not-exist');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: '404 Not Found' })).toBeVisible();
});

test('サイト内リンクがすべてベースパス配下を指している', async ({ page, baseURL }) => {
  const basePath = new URL(baseURL ?? '').pathname.replace(/\/$/, '');
  for (const path of ['', 'categories', 'tags', 'series', 'search', 'this-page-does-not-exist']) {
    await page.goto(path);
    const hrefs = await page
      .locator('a[href^="/"], link[href^="/"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute('href') ?? ''));
    for (const href of hrefs) {
      expect(href, `${path || '/'} のリンク ${href}`).toMatch(new RegExp(`^${basePath}(/|$)`));
    }
  }
});

for (const path of [
  '',
  'categories',
  'categories/tech',
  'tags',
  'tags/linux',
  'series',
  'series/linux',
]) {
  test(`${path || 'トップページ'} にアクセシビリティ違反がない`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}
