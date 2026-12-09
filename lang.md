# Astro プロジェクトのルール

## 技術スタック

- パッケージマネージャ: **pnpm**（npm/yarn は使わない）
- lint/fmt: Biome
- ユニットテスト: Vitest（jsdom + testing-library）
- E2E / a11y: Playwright + axe-core
- 全文検索: Pagefind（`pnpm build` 後の `postbuild` で自動実行）

## ディレクトリ構成

- `src/pages/`: ルーティング（Astro 規約）
- `src/layouts/`: レイアウト
- `src/features/`: 機能単位のモジュール
- `src/shared/ui/`: 汎用コンポーネント
- `src/shared/lib/`: ユーティリティ
- `src/shared/config/`: 定数（サイト設定など）
- `src/content/`: Content Collections
- `src/styles/`: グローバル CSS / デザイントークン

## 環境変数

- `PUBLIC_SITE_URL` などは `.env` に書く（`.env.example` を参照）
- 設定値は `astro.config.mjs` の `env.schema` と `src/shared/config/` 経由で参照

## コマンド

- `just dev` / `just build` / `just test` / `just e2e` / `just check` / `just fmt` / `just lint`
- 直接実行する場合も `pnpm <script>` を使う

## Astro v7 の注意点

- `astro dev` / `astro preview` は TTY なし環境で自動的にバックグラウンド化する
- 二重起動時は `astro dev stop` で停止、または `--ignore-lock` で強制起動
- Playwright は `pnpm build && pnpm astro preview --ignore-lock` で立ち上げる

## 開発ドキュメント

公式ドキュメントも必要に応じて参照：
<https://docs.astro.build>
