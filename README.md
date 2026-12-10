# my-notes

学習した内容をまとめるノートサイトです。IT に限らず、さまざまな分野のノートをスライドや記事の形式で公開します。

- フレームワーク: [Astro](https://docs.astro.build)
- スライド: [reveal.js](https://revealjs.com)
- 全文検索: [Pagefind](https://pagefind.app)
- 公開先: GitHub Pages（ベースパス付きのプロジェクトサイト）

## ページ構成

| URL | 内容 |
| --- | --- |
| `/` | カテゴリ、シリーズ、最近の更新 |
| `/categories` / `/categories/[id]` | カテゴリの一覧 / カテゴリ別のノート |
| `/tags` / `/tags/[tag]` | タグの一覧 / タグ別のノート |
| `/series` / `/series/[id]` | シリーズの一覧 / シリーズの目次 |
| `/notes/[slug]` | ノート本体（形式に応じてスライドか記事で表示） |
| `/search` | 全文検索（カテゴリ・形式で絞り込み） |
| `/rss.xml` | RSS フィード |

ノートが 1 件もないカテゴリ・シリーズは一覧に表示せず、ページも生成しません。

## ノートの追加

`src/content/notes/<slug>.mdx` を作成します。ファイル名がそのまま URL（`/notes/<slug>`）になります。

```mdx
---
title: Linux入門と基本コマンド
description: 一覧や OGP に表示する説明文（必須）
format: slide # slide（スライド）または article（記事）
category: tech # src/shared/config/categories.ts の id
tags: [linux, cli] # 任意。小文字に正規化される
series: linux # 任意。src/content/series.yaml の id
seriesOrder: 1 # series を指定した場合は必須
date: 2026-12-09
updated: 2026-12-10 # 任意
references: # 任意。記事の末尾に表示する（スライドでは表示しない）
  - title: 参考資料の名前
    url: https://example.com
draft: false # true にすると本番ビルドから除外（開発サーバーでは表示）
---
```

フロントマターの値は `src/content.config.ts` のスキーマで検証され、存在しないカテゴリやシリーズを指定するとビルドエラーになります。

### 形式の選び方

内容に合った形式を選びます。形式を変えても URL は変わりません。

- **slide**: 発表や要点の整理に向いた内容
- **article**: 文章で説明する内容、年表、用語集、チートシートなど

### スライド（`format: slide`）の書き方

- タイトルスライドはフロントマター（`title`・`category`・`date`）から自動生成されるので、本文には書きません
- 参考文献はフロントマターの `references` ではなく、使ったスライドの本文に書きます
- スライドは `<section>` で区切ります。`<section>` を入れ子にすると縦方向のスライドになります
- `<section>` の内側は Markdown で書けます。タグと Markdown の間には空行を入れます
- コードは fenced code（` ```bash `）で書きます。ビルド時に Shiki でハイライトされます
- コメントは `{/* ... */}` で書きます（MDX では `<!-- -->` は使えません）

````mdx
<section>
<section>

## 章のタイトル

</section>
<section>

## スライドのタイトル

- 箇条書き

```bash
$ ls -l
```

</section>
</section>
````

### 記事（`format: article`）の書き方

通常の Markdown（MDX）で書きます。見出しは `##` から始めます（`#` はタイトルとして自動で表示されます）。

## カテゴリ・シリーズの追加

- **カテゴリ**: `src/shared/config/categories.ts` の `CATEGORIES` に追加します（大分類のみ）。細かい分類にはタグを使います
- **シリーズ**: `src/content/series.yaml` に追加します

## 開発

```sh
pnpm install
pnpm dev        # 開発サーバー
pnpm build      # 本番ビルド（Pagefind のインデックスも生成）
pnpm check      # 型チェック
pnpm test       # ユニットテスト（Vitest）
pnpm e2e        # E2E テスト（Playwright）
pnpm biome check .
```

サイト内リンクは必ず `withBase()`（`src/shared/lib/url.ts`）を通して、ベースパスを付けます。E2E テストはベースパス付き（`/my-notes`）でビルドして実行するため、付け忘れがあると検出されます。
