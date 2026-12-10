import { describe, expect, it } from 'vitest';
import {
  collectTags,
  countByCategory,
  filterByCategory,
  filterByTag,
  getSeriesNeighbors,
  type NoteLike,
  selectPublished,
  selectSeries,
} from './notes';
import { normalizeTag } from './tags';

function note(id: string, overrides: Partial<NoteLike['data']> = {}): NoteLike {
  return {
    id,
    data: {
      category: 'tech',
      tags: [],
      date: new Date('2026-01-01'),
      draft: false,
      ...overrides,
    },
  };
}

describe('selectPublished', () => {
  const notes = [
    note('old', { date: new Date('2026-01-01') }),
    note('draft', { date: new Date('2026-03-01'), draft: true }),
    note('new', { date: new Date('2026-02-01') }),
  ];

  it('下書きを除外して新しい順に並べる', () => {
    expect(selectPublished(notes, false).map((n) => n.id)).toEqual(['new', 'old']);
  });

  it('includeDrafts のときは下書きも含める', () => {
    expect(selectPublished(notes, true).map((n) => n.id)).toEqual(['draft', 'new', 'old']);
  });

  it('同じ日付なら id 順に並べる', () => {
    const sameDay = [note('b'), note('a')];
    expect(selectPublished(sameDay, false).map((n) => n.id)).toEqual(['a', 'b']);
  });
});

describe('カテゴリ', () => {
  const notes = [note('a'), note('b', { category: 'science' }), note('c')];

  it('filterByCategory はカテゴリで絞り込む', () => {
    expect(filterByCategory(notes, 'tech').map((n) => n.id)).toEqual(['a', 'c']);
  });

  it('countByCategory はノートのあるカテゴリだけ数える', () => {
    expect(countByCategory(notes)).toEqual(
      new Map([
        ['tech', 2],
        ['science', 1],
      ]),
    );
  });
});

describe('タグ', () => {
  const notes = [
    note('a', { tags: ['linux', 'cli'] }),
    note('b', { tags: ['linux'] }),
    note('c', { tags: ['beta'] }),
  ];

  it('filterByTag はタグで絞り込む', () => {
    expect(filterByTag(notes, 'linux').map((n) => n.id)).toEqual(['a', 'b']);
  });

  it('collectTags は件数の多い順、同数なら名前順に並べる', () => {
    expect(collectTags(notes)).toEqual([
      { tag: 'linux', count: 2 },
      { tag: 'beta', count: 1 },
      { tag: 'cli', count: 1 },
    ]);
  });

  it('normalizeTag は空白を除き小文字にする', () => {
    expect(normalizeTag('  Linux ')).toBe('linux');
  });
});

describe('シリーズ', () => {
  const linux = { id: 'linux' };
  const notes = [
    note('third', { series: linux, seriesOrder: 3 }),
    note('first', { series: linux, seriesOrder: 1 }),
    note('other', { series: { id: 'other' }, seriesOrder: 1 }),
    note('second', { series: linux, seriesOrder: 2 }),
    note('standalone'),
  ];

  it('selectSeries は seriesOrder の順に並べる', () => {
    expect(selectSeries(notes, 'linux').map((n) => n.id)).toEqual(['first', 'second', 'third']);
  });

  it('getSeriesNeighbors は前後のノートを返す', () => {
    const second = notes.find((n) => n.id === 'second') as NoteLike;
    const { prev, next } = getSeriesNeighbors(notes, second);
    expect(prev?.id).toBe('first');
    expect(next?.id).toBe('third');
  });

  it('先頭・末尾では片側が undefined になる', () => {
    const first = notes.find((n) => n.id === 'first') as NoteLike;
    expect(getSeriesNeighbors(notes, first).prev).toBeUndefined();
    const third = notes.find((n) => n.id === 'third') as NoteLike;
    expect(getSeriesNeighbors(notes, third).next).toBeUndefined();
  });

  it('シリーズに属さないノートは前後なし', () => {
    const standalone = notes.find((n) => n.id === 'standalone') as NoteLike;
    expect(getSeriesNeighbors(notes, standalone)).toEqual({ prev: undefined, next: undefined });
  });
});
