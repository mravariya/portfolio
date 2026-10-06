import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = await getCollection('blog');
  return rss({
    title: 'Mahesh Ravariya — Writing & Reflections',
    description: 'Articles on Cambridge Computer Science, AI in Education, Technical Policy, and Learning Design.',
    site: context.site || 'https://mravariya.pw',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/blogs/${post.id}/`,
    })),
    customData: `<language>en-us</language>`,
  });
}

