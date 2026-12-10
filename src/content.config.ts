import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { normalizeTag } from '@/features/notes/lib/tags';
import { CATEGORY_IDS, FORMATS, type Format } from '@/shared/config/categories';

const notes = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/notes' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string().min(1),
      format: z.enum(Object.keys(FORMATS) as [Format, ...Format[]]),
      category: z.enum(CATEGORY_IDS),
      tags: z.array(z.string().transform(normalizeTag)).default([]),
      series: reference('series').optional(),
      seriesOrder: z.number().int().positive().optional(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      references: z.array(z.object({ title: z.string(), url: z.url().optional() })).default([]),
      draft: z.boolean().default(false),
    })
    .refine((data) => (data.series === undefined) === (data.seriesOrder === undefined), {
      message: 'series と seriesOrder は両方指定するか、両方省略してください',
      path: ['seriesOrder'],
    }),
});

const series = defineCollection({
  loader: file('src/content/series.yaml'),
  schema: z.object({
    title: z.string(),
    description: z.string(),
  }),
});

export const collections = { notes, series };
