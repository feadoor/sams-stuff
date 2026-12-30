import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { genres } from './genres';

const post = z.object({
  baseGenres: z.array(z.string().trim().min(1)).min(1),
  tags: z.array(z.string().trim().min(1)).default([]),
  published: z.coerce.date(),
  draft: z.boolean().optional(),
});

const puzzle = z.object({
  number: z.number().int().positive(),
  genre: z.enum(Object.keys(genres) as [keyof typeof genres, ...(keyof typeof genres)[]]),
  difficulty: z.union([z.number().int().min(1).max(10), z.literal('?')]).optional(),
  part: z.string().optional(),
  image: z.string(),
  tall: z.boolean().optional(),
  rules: z.string().optional(),
  solvers: z.array(z.object({ name: z.string(), url: z.url() })).min(1),
});

const logic = defineCollection({
  loader: glob({ base: './src/content/logic', pattern: '*.md' }),
  schema: z.union([
    post.extend({
      title: z.string(),
      difficulty: puzzle.shape.difficulty,
      sharedRules: z.string(),
      puzzles: z.array(puzzle).min(2),
    }),
    post.extend(puzzle.shape),
  ]),
});

export const collections = { logic };
