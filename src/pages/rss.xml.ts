import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { notePath } from '@/features/notes/lib/paths';
import { getNotes } from '@/features/notes/lib/queries';
import { getCategory } from '@/shared/config/categories';
import { SITE } from '@/shared/config/site';

export const GET: APIRoute = async ({ site }) => {
  const notes = await getNotes();
  const siteUrl = new URL(site ?? SITE.url);
  return rss({
    title: SITE.title,
    description: SITE.description || SITE.title,
    site: siteUrl.href,
    trailingSlash: false,
    items: notes.map((note) => ({
      title: note.data.title,
      description: note.data.description,
      pubDate: note.data.date,
      // notePath はベースパスを含むので、origin と組み合わせて絶対 URL にする
      link: new URL(notePath(note.id), siteUrl.origin).href,
      categories: [getCategory(note.data.category).label, ...note.data.tags],
    })),
  });
};
