import { type CollectionEntry, getCollection, getEntry } from 'astro:content';
import { selectPublished } from './notes';

export type Note = CollectionEntry<'notes'>;
export type Series = CollectionEntry<'series'>;

/** 公開対象のノートを新しい順に返す（開発時は下書きも含める） */
export async function getNotes(): Promise<Note[]> {
  return selectPublished(await getCollection('notes'), import.meta.env.DEV);
}

export async function getSeriesList(): Promise<Series[]> {
  return getCollection('series');
}

export async function getSeries(id: string): Promise<Series | undefined> {
  return getEntry('series', id);
}
