import { expect, test } from '@playwright/test';

test('トップ → カテゴリ → ノートと辿れる', async ({ page }) => {
  await page.goto('');
  await page
    .getByRole('link', { name: /情報・技術/ })
    .first()
    .click();
  await expect(page.getByRole('heading', { level: 1, name: /情報・技術/ })).toBeVisible();

  await page.getByRole('link', { name: 'Linux入門と基本コマンド' }).click();
  await expect(page).toHaveURL(/\/notes\/linux-basics-and-commands/);
  await expect(
    page.getByRole('heading', { level: 1, name: 'Linux入門と基本コマンド' }),
  ).toBeVisible();
});

test('スライドが reveal.js で表示され、コードがハイライトされる', async ({ page }) => {
  await page.goto('notes/linux-basics-and-commands');
  await expect(page.locator('.reveal.ready')).toBeAttached();
  await expect(page).toHaveTitle('Linux入門と基本コマンド | my-notes');
  await expect(page.locator('pre.astro-code').first()).toBeAttached();
});

test('スライドの最後にノートの情報が表示される', async ({ page }) => {
  await page.goto('notes/linux-basics-and-commands');
  await expect(page.locator('.reveal.ready')).toBeAttached();
  // 最後のスライドへ移動（表示中以外のスライドは aria-hidden になる）
  await page.keyboard.press('End');
  const about = page.locator('section.note-about');
  await expect(about.getByRole('heading', { name: 'このスライドについて' })).toBeVisible();
  await expect(about.getByRole('link', { name: '#linux' })).toBeVisible();
  await expect(about.getByRole('link', { name: 'Linux', exact: true })).toBeVisible();
});

test('シリーズページにノートが順番に並ぶ', async ({ page }) => {
  await page.goto('series/linux');
  await expect(page.getByRole('heading', { level: 1, name: 'Linux' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Linux入門と基本コマンド' })).toBeVisible();
});

test('タグページからノートに辿れる', async ({ page }) => {
  await page.goto('tags');
  await page.getByRole('link', { name: /#linux/ }).click();
  await expect(page.getByRole('heading', { level: 1, name: '#linux' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Linux入門と基本コマンド' })).toBeVisible();
});

test('RSS フィードにノートが含まれる', async ({ request, baseURL }) => {
  const response = await request.get('rss.xml');
  expect(response.ok()).toBe(true);
  const body = await response.text();
  expect(body).toContain('<title>Linux入門と基本コマンド</title>');
  expect(body).toContain(`${baseURL}notes/linux-basics-and-commands`);
});
