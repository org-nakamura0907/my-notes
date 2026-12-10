/**
 * ノートの大分類。
 * ノートのフロントマター `category` にはここの `id` を指定する（それ以外はビルドエラー）。
 */
export const CATEGORIES = [
  {
    id: 'tech',
    label: '情報・技術',
    description: 'OS、ネットワーク、プログラミング、データベース、セキュリティなど',
    icon: '💻',
    color: 'oklch(0.55 0.15 250)',
  },
  {
    id: 'science',
    label: '自然科学',
    description: '数学、物理、化学、生物など',
    icon: '🔬',
    color: 'oklch(0.55 0.13 160)',
  },
  {
    id: 'society',
    label: '社会・ビジネス',
    description: '経済、法律、会計、マネジメントなど',
    icon: '🏛️',
    color: 'oklch(0.55 0.13 60)',
  },
  {
    id: 'humanities',
    label: '人文',
    description: '歴史、哲学、心理学など',
    icon: '📜',
    color: 'oklch(0.5 0.13 20)',
  },
  {
    id: 'language',
    label: '語学',
    description: '英語をはじめとする外国語',
    icon: '🗣️',
    color: 'oklch(0.55 0.15 300)',
  },
  {
    id: 'life',
    label: '生活・教養',
    description: 'お金、健康、料理、芸術など',
    icon: '🌱',
    color: 'oklch(0.55 0.12 130)',
  },
] as const;

export type Category = (typeof CATEGORIES)[number];
export type CategoryId = Category['id'];

export const CATEGORY_IDS = CATEGORIES.map((c) => c.id) as [CategoryId, ...CategoryId[]];

export function getCategory(id: CategoryId): Category {
  const category = CATEGORIES.find((c) => c.id === id);
  if (!category) {
    throw new Error(`Unknown category: ${id}`);
  }
  return category;
}

/** ノートの表示形式 */
export const FORMATS = {
  slide: 'スライド',
  article: '記事',
} as const;

export type Format = keyof typeof FORMATS;
