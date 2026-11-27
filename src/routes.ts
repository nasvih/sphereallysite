import { lazyPage } from './lib/lazyPage';

export const BlogPage = lazyPage(() => import('./pages/Blog'));
export const BlogPostPage = lazyPage(() => import('./pages/BlogPost'));
export const LandingPage = lazyPage(() => import('./pages/LandingPage'));

/** Preload the code for whichever route is at `pathname` (before hydration / prerender). */
export function preloadRoute(pathname: string) {
  const p = pathname.replace(/\/+$/, '') || '/';
  if (p === '/') return Promise.resolve();
  if (p === '/blog') return BlogPage.preload();
  if (p.startsWith('/blog/')) return BlogPostPage.preload();
  return LandingPage.preload();
}
