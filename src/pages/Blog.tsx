import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Seo } from '@/components/Seo';
import { BlogCta } from '@/components/BlogCta';
import { allPosts as posts } from '@/content/allPosts';
import { formatDate } from '@/lib/format';
import { Breadcrumbs, breadcrumbJsonLd } from '@/components/Breadcrumbs';
import { SITE_URL } from '@/lib/site';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Blog', path: '/blog' },
];

const Blog = () => {
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      '@id': `${SITE_URL}/blog#blog`,
      name: 'SphereAlly Blog',
      url: `${SITE_URL}/blog`,
      inLanguage: 'en-IN',
      publisher: { '@id': `${SITE_URL}/#organization` },
      blogPost: posts.map((p) => ({
        '@type': 'BlogPosting',
        headline: p.title,
        url: `${SITE_URL}/blog/${p.slug}`,
        datePublished: p.date,
      })),
    },
    breadcrumbJsonLd(crumbs),
  ];

  return (
    <main className="min-h-screen bg-background">
      <Seo
        title="Blog: Online Tuition, Board Exams & Study Tips | SphereAlly"
        description="Practical guides for parents and students on online tuition, CBSE and Kerala State board exams, NEET/JEE preparation, choosing a tutor and studying Maths and Science."
        path="/blog"
        jsonLd={jsonLd}
      />
      <Navbar />

      <header className="relative overflow-hidden bg-primary pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-sphere-navy-dark to-primary" />
        <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[150px]" />
        <div className="relative z-10 container-narrow text-center">
          <div className="flex justify-center"><Breadcrumbs items={crumbs} /></div>
          <span className="text-sm font-medium text-primary-foreground/70 tracking-widest uppercase mb-4 block">
            SphereAlly Blog
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 tracking-tight">
            Guides for Parents & Students
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Honest, practical advice on online tuition, board exams, entrance preparation and better study habits.
          </p>
        </div>
      </header>

      <section className="py-16 md:py-20 bg-secondary">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col p-8 bg-background rounded-3xl border border-border hover:border-primary/20 transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
              >
                <span className="text-xs font-medium text-primary/70 tracking-widest uppercase mb-4">
                  {post.category}
                </span>
                <h2 className="text-xl font-semibold text-foreground mb-3 leading-snug">
                  <a href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                    {post.title}
                  </a>
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">{post.excerpt}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readMinutes} min read
                  </span>
                  <a
                    href={`/blog/${post.slug}`}
                    className="font-semibold text-primary group-hover:translate-x-1 transition-transform"
                    aria-label={`Read: ${post.title}`}
                  >
                    Read →
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16">
            <BlogCta />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Blog;
