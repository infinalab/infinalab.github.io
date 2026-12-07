import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site } from '@/data/site';
import { getPosts } from '@/lib/blog';

// Always a valid feed; it is simply empty until the first post is published.
export async function GET(context: APIContext) {
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  return rss({
    title: `${site.name} — Writing`,
    description: 'Notes on data systems, machine learning, and the process of building.',
    site: context.site ?? site.url,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.publishedAt,
      categories: p.data.tags,
      link: `/blog/${p.id}/`,
    })),
  });
}
