import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.toString() || 'https://mravariya.pw').replace(/\/$/, '');
  const today = new Date().toISOString().split('T')[0];

  const staticRoutes = [
    '',
    '/articles',
    '/books',
    '/code',
    '/design',
    '/education',
    '/findings',
    '/get-in-touch',
  ];

  const [articles, books, code, design, education, findings] = await Promise.all([
    getCollection('articles').catch(() => []),
    getCollection('books').catch(() => []),
    getCollection('code').catch(() => []),
    getCollection('design').catch(() => []),
    getCollection('education').catch(() => []),
    getCollection('findings').catch(() => []),
  ]);

  const dynamicRoutes: string[] = [
    ...articles.map((item) => `/articles/${item.id}`),
    ...books.map((item) => `/books/${item.id}`),
    ...code.map((item) => `/code/${item.id}`),
    ...design.map((item) => `/design/${item.id}`),
    ...education.map((item) => `/education/${item.id}`),
    ...findings.map((item) => `/findings/${item.id}`),
    ...Array.from({ length: 26 }, (_, i) => `/education/lexicon/${String.fromCharCode(97 + i)}`),
  ];

  const allUrls = [...staticRoutes, ...dynamicRoutes];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (route) => `  <url>
    <loc>${baseUrl}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route === '' ? 'daily' : route.startsWith('/education/lexicon') ? 'monthly' : 'weekly'}</changefreq>
    <priority>${route === '' ? '1.0' : route === '/education' ? '0.9' : route.split('/').length === 2 ? '0.8' : '0.6'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};

