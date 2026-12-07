import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/**
 * Published posts, newest first. Drafts are visible only on the local dev
 * server, never in a build: pages, feed, sitemap and lists all go through here.
 */
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());
}

/** Reading time in minutes: 220 words per minute for Latin text, 400 characters for CJK. */
export function readingTime(body: string): number {
  const text = body.replace(/```[\s\S]*?```/g, ' ').replace(/[#>*_`~\[\]()!-]/g, ' ');
  const cjk = (text.match(/[㐀-鿿]/g) ?? []).length;
  const words = (text.replace(/[㐀-鿿]/g, ' ').match(/[A-Za-z0-9À-ɏ']+/g) ?? []).length;
  return Math.max(1, Math.round(words / 220 + cjk / 400));
}

export function formatDate(d: Date, lang: 'en' | 'zh' = 'en'): string {
  return d.toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

export const tagSlug = (tag: string) => encodeURIComponent(tag.trim().toLowerCase().replace(/\s+/g, '-'));
