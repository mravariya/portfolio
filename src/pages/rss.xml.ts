import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const [articles, books] = await Promise.all([
    getCollection('articles').catch(() => []),
    getCollection('books').catch(() => []),
  ]);

  const items = [...articles, ...books].map((item) => ({
    title: item.data.title,
    pubDate: item.data.pubDate,
    description: item.data.description,
    link: `/${item.collection}/${item.id}/`,
  }));

  return rss({
    title: 'Mahesh Ravariya — Writing & Reflections',
    description: 'Pedagogy in Cambridge Computer Science, Design Thinking, Educational Technology, and Public Policy.',
    site: context.site || 'https://mravariya.pw',
    items,
    customData: `<language>en-us</language>`,
  });
}

