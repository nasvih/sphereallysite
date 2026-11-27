import { useParams } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Seo } from '@/components/Seo';
import { BlogCta } from '@/components/BlogCta';
import { Markdown } from '@/lib/markdown';
import { getAnyPost as getPost, allPosts as posts } from '@/content/allPosts';
import { landings } from '@/content/landing';
import { Breadcrumbs, breadcrumbJsonLd } from '@/components/Breadcrumbs';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/site';
import { formatDate } from '@/lib/format';
import NotFound from './NotFound';

const BlogPost = () => {
  const { slug } = useParams();
  const post = getPost(slug);
  if (!post) return <NotFound />;

  const url = `${SITE_URL}/blog/${post.slug}`;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` },
  ];
  // Landing pages this post links to (topic cluster), shown as "Related courses".
  const linkedLandings = landings.filter((l) => post.body.includes(`(/${l.slug})`)).slice(0, 3);
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const wordCount = post.body.split(/\s+/).filter(Boolean).length;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: post.title,
      description: post.description,
      url,
      mainEntityOfPage: url,
      image: DEFAULT_OG_IMAGE,
      datePublished: post.date,
      dateModified: post.date,
      inLanguage: 'en-IN',
      articleSection: post.category,
      wordCount,
      author: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      isPartOf: { '@id': `${SITE_URL}/blog#blog` },
    },
    breadcrumbJsonLd(crumbs),
  ];

  return (
    <main className="min-h-screen bg-background">
      <Seo
        title={post.metaTitle}
        description={post.description}
        path={`/blog/${post.slug}`}
        type="article"
        publishedTime={post.date}
        modifiedTime={post.date}
        jsonLd={jsonLd}
      />
      <Navbar />

      <header className="relative overflow-hidden bg-primary pt-36 pb-16 md:pt-44 md:pb-24">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-sphere-navy-dark to-primary" />
        <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[150px]" />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <Breadcrumbs items={crumbs} />
          <span className="text-xs font-medium text-accent tracking-widest uppercase mb-4 block">{post.category}</span>
          <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-6 leading-tight tracking-tight">
            {post.title}
          </h1>
          <p className="text-primary-foreground/70 text-sm">
            By SphereAlly · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readMinutes} min read
          </p>
        </div>
      </header>

      <article className="max-w-3xl mx-auto px-6 py-16 md:py-20">
        <div className="prose prose-lg max-w-none text-foreground prose-headings:font-outfit prose-headings:tracking-tight prose-headings:text-primary prose-h2:text-3xl prose-h2:mt-14 prose-h3:text-xl prose-p:text-muted-foreground prose-li:text-muted-foreground prose-strong:text-foreground prose-a:text-primary prose-a:font-medium prose-a:underline-offset-4 prose-blockquote:border-accent prose-blockquote:text-foreground prose-li:marker:text-primary/60">
          <Markdown source={post.body} />
        </div>

        {linkedLandings.length > 0 && (
          <div className="mt-12 p-6 md:p-8 bg-secondary rounded-3xl border border-border">
            <h2 className="text-lg font-semibold text-primary mb-4">Related courses</h2>
            <ul className="flex flex-wrap gap-3">
              {linkedLandings.map((l) => (
                <li key={l.slug}>
                  <a
                    href={`/${l.slug}`}
                    className="inline-block px-4 py-2 bg-background rounded-full border border-border text-sm font-medium text-foreground hover:border-primary/30 hover:text-primary transition-colors"
                  >
                    {l.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-16">
          <BlogCta />
        </div>
      </article>

      <section aria-labelledby="related-heading" className="bg-secondary py-16 md:py-20">
        <div className="container-wide">
          <h2 id="related-heading" className="text-2xl md:text-3xl font-bold text-primary mb-8">
            Keep reading
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((p) => (
              <a
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group p-6 bg-background rounded-3xl border border-border hover:border-primary/20 transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
              >
                <span className="text-xs font-medium text-primary/70 tracking-widest uppercase mb-3 block">
                  {p.category}
                </span>
                <span className="block text-lg font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">
                  {p.title}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default BlogPost;
