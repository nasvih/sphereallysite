import { posts, type Post } from './posts';
import { morePosts } from './posts-more';

const withReadTime = (p: Post): Post => ({
  ...p,
  readMinutes: Math.max(3, Math.round(p.body.split(/\s+/).filter(Boolean).length / 160)),
});

/** All blog posts in the order listed on /blog. */
export const allPosts: Post[] = [...posts, ...morePosts].map(withReadTime);
export const getAnyPost = (slug: string | undefined) => allPosts.find((p) => p.slug === slug);
