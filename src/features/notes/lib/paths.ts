import type { CategoryId } from '@/shared/config/categories';
import { withBase } from '@/shared/lib/url';

export const notePath = (id: string) => withBase(`/notes/${id}`);
export const categoryPath = (id: CategoryId) => withBase(`/categories/${id}`);
export const tagPath = (tag: string) => withBase(`/tags/${encodeURIComponent(tag)}`);
export const seriesPath = (id: string) => withBase(`/series/${id}`);
