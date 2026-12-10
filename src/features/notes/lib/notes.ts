import type { CategoryId } from '@/shared/config/categories';

/**
 * ノートの一覧処理に必要な最小限の形。
 * `CollectionEntry<'notes'>` はこの形を満たすため、そのまま渡せる。
 */
export interface NoteLike {
  id: string;
  data: {
    category: CategoryId;
    tags: string[];
    series?: { id: string } | undefined;
    seriesOrder?: number | undefined;
    date: Date;
    draft: boolean;
  };
}

/** `includeDrafts` が false のとき下書きを除外し、新しい順に並べる */
export function selectPublished<T extends NoteLike>(notes: T[], includeDrafts: boolean): T[] {
  return notes
    .filter((note) => includeDrafts || !note.data.draft)
    .toSorted((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id));
}

export function filterByCategory<T extends NoteLike>(notes: T[], category: CategoryId): T[] {
  return notes.filter((note) => note.data.category === category);
}

export function countByCategory(notes: NoteLike[]): Map<CategoryId, number> {
  const counts = new Map<CategoryId, number>();
  for (const note of notes) {
    counts.set(note.data.category, (counts.get(note.data.category) ?? 0) + 1);
  }
  return counts;
}

export function filterByTag<T extends NoteLike>(notes: T[], tag: string): T[] {
  return notes.filter((note) => note.data.tags.includes(tag));
}

export interface TagCount {
  tag: string;
  count: number;
}

/** タグを件数の多い順（同数なら名前順）に並べる */
export function collectTags(notes: NoteLike[]): TagCount[] {
  const counts = new Map<string, number>();
  for (const note of notes) {
    for (const tag of note.data.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .toSorted((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

/** シリーズに属するノートを `seriesOrder` の順に並べる */
export function selectSeries<T extends NoteLike>(notes: T[], seriesId: string): T[] {
  return notes
    .filter((note) => note.data.series?.id === seriesId)
    .toSorted((a, b) => (a.data.seriesOrder ?? 0) - (b.data.seriesOrder ?? 0));
}

export interface Neighbors<T> {
  prev: T | undefined;
  next: T | undefined;
}

/** シリーズ内の前後のノートを返す。シリーズに属さない場合はどちらも undefined */
export function getSeriesNeighbors<T extends NoteLike>(notes: T[], note: T): Neighbors<T> {
  const seriesId = note.data.series?.id;
  if (seriesId === undefined) {
    return { prev: undefined, next: undefined };
  }
  const ordered = selectSeries(notes, seriesId);
  const index = ordered.findIndex((n) => n.id === note.id);
  if (index === -1) {
    return { prev: undefined, next: undefined };
  }
  return { prev: ordered[index - 1], next: ordered[index + 1] };
}
