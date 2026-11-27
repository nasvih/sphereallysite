import { SITE_URL } from '@/lib/site';

export interface Crumb {
  name: string;
  path: string;
}

/** Visible breadcrumb trail (for dark hero headers) */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-primary-foreground/70">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-2 min-w-0">
              {i > 0 && <span aria-hidden="true">/</span>}
              {last ? (
                <span aria-current="page" className="text-primary-foreground/90 truncate max-w-[16rem] sm:max-w-none">
                  {c.name}
                </span>
              ) : (
                <a href={c.path} className="hover:text-primary-foreground transition-colors">
                  {c.name}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export const breadcrumbJsonLd = (items: Crumb[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: c.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${c.path}`,
  })),
});
