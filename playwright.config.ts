import { defineConfig } from '@playwright/test';

// 本番（GitHub Pages のプロジェクトサイト）と同じくベースパス付きでビルドし、
// サイト内リンクのベースパス漏れを検出する
const SITE_URL = 'http://localhost:4321/my-notes';

export default defineConfig({
  testDir: './e2e',
  webServer: {
    command: 'pnpm build && pnpm astro preview --ignore-lock',
    url: SITE_URL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: {
      PUBLIC_SITE_URL: SITE_URL,
    },
  },
  use: {
    // 末尾のスラッシュにより、page.goto('notes/...') のような相対パスがベースパス配下に解決される
    baseURL: `${SITE_URL}/`,
  },
});
