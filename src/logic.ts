import type { CollectionEntry } from 'astro:content';

export function describePost(data: CollectionEntry<'logic'>['data']) {
  if ('puzzles' in data) {
    const { title, puzzles } = data;
    const numbers = `#${puzzles[0].number}–${puzzles[puzzles.length - 1].number}`;
    return { title, puzzles, numbers };
  }
  return { title: data.part ?? data.genre, puzzles: [data], numbers: `#${data.number}` };
}
