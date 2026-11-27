import { useParams } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Seo } from '@/components/Seo';
import { BlogCta } from '@/components/BlogCta';
import { Breadcrumbs, breadcrumbJsonLd } from '@/components/Breadcrumbs';
import { Markdown } from '@/lib/markdown';
import { getLanding, landings } from '@/content/landing';
import { allPosts } from '@/content/allPosts';
import { SITE_URL, whatsappLink } from '@/lib/site';
import NotFound from './NotFound';

const LandingPage = () => {
  const { slug } = useParams();
  const page = getLanding(slug);
  if (!page) return <NotFound />;

  const path = `/${page.slug}`;
  const url = `${SITE_URL}${path}`;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: page.title, path },
  ];
  const related = page.relatedPosts
    .map((s) => allPosts.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const otherPages = landings.filter((l) => l.slug !== page.slug);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${url}#service`,
      name: page.title,
      description: page.description,
      url,
      serviceType: 'Online tuition',
      provider: { '@id': `${SITE_URL}/#organization` },
      availableChannel: {
        '@type': 'ServiceChannel',
        serviceUrl: url,
        availableLanguage: ['English', 'Malayalam'],
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    breadcrumbJsonLd(crumbs),
  ];

  return (
    <main className="min-h-screen bg-background">
      <Seo title={page.metaTitle} description={page.description} path={path} jsonLd={jsonLd} />
      <Navbar />

      <header className="relative overflow-hidden bg-primary pt-36 pb-16 md:pt-44 md:pb-24">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-sphere-navy-dark to-primary" />
        <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[150px]" />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <Breadcrumbs items={crumbs} />
          <span className="text-xs font-medium text-accent tracking-widest uppercase mb-4 block">{page.eyebrow}</span>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight tracking-tight">
            {page.title}
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mb-10">{page.intro}</p>
          <div className="flex flex-wrap gap-4">
            <a
              href={whatsappLink(`Hi SphereAlly, I would like to book a free demo class (${page.eyebrow}).`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary-foreground text-primary rounded-full font-semibold hover:scale-105 transition-transform duration-300"
            >
              Book a Free Demo
            </a>
            <a
              href="/#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-primary-foreground/40 text-primary-foreground rounded-full font-semibold hover:bg-primary-foreground/10 transition-colors duration-300"
            >
              Send an Enquiry
            </a>
          </div>
        </div>
      </header>

      <article className="max-w-3xl mx-auto px-6 py-16 md:py-20">
        <div className="prose prose-lg max-w-none text-foreground prose-headings:font-outfit prose-headings:tracking-tight prose-headings:text-primary prose-h2:text-3xl prose-h2:mt-14 prose-h3:text-xl prose-p:text-muted-foreground prose-li:text-muted-foreground prose-strong:text-foreground prose-a:text-primary prose-a:font-medium prose-a:underline-offset-4 prose-blockquote:border-accent prose-blockquote:text-foreground prose-li:marker:text-primary/60">
          <Markdown source={page.body} />
        </div>
      </article>

      <section aria-labelledby="faq-heading" className="bg-secondary py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-6">
          <span className="text-sm font-medium text-primary/70 tracking-widest uppercase mb-4 block">FAQ</span>
          <h2 id="faq-heading" className="text-3xl md:text-4xl font-bold text-primary mb-10">
            Frequently asked questions
          </h2>
          <div className="space-y-4">
            {page.faqs.map((f) => (
              <div key={f.q} className="p-6 md:p-8 bg-background rounded-3xl border border-border">
                <h3 className="text-lg font-semibold text-foreground mb-2">{f.q}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-16 md:py-20">
        <BlogCta />

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-8">Helpful guides</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((p) => (
                <a
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group p-6 bg-secondary rounded-3xl border border-transparent hover:border-primary/20 transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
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
        )}

        <nav aria-label="Other courses" className="mt-16">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">Explore other courses</h2>
          <ul className="flex flex-wrap gap-3">
            {otherPages.map((l) => (
              <li key={l.slug}>
                <a
                  href={`/${l.slug}`}
                  className="inline-block px-4 py-2 bg-secondary rounded-full border border-border text-sm font-medium text-foreground hover:border-primary/30 hover:text-primary transition-colors"
                >
                  {l.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <Footer />
    </main>
  );
};

export default LandingPage;
