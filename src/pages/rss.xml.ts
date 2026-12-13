import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';

export async function GET(context: APIContext) {
  const posts = (await getCollection('journal', ({ data }) => data.published)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );

  return rss({
    title: 'Karello Studio Engineering Journal',
    description:
      'Independent software, games, and privacy tools built by one developer. Offline-first by default.',
    site: context.site ?? 'https://karellostudio.com',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.summary,
      link: `/journal/${post.id}/`,
    })),
  });
}
