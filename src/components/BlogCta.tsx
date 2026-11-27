import { whatsappLink } from '@/lib/site';

export function BlogCta() {
  return (
    <aside className="p-8 md:p-10 bg-gradient-to-br from-primary to-sphere-navy-dark rounded-3xl text-primary-foreground">
      <h2 className="text-2xl md:text-3xl font-bold mb-3">Free Demo Class + Assessment Test</h2>
      <p className="text-primary-foreground/80 text-lg mb-6 max-w-2xl">
        See how one-to-one mentoring works for your child. Book a complimentary 1-day demo class and caliber
        assessment test, in English or Malayalam.
      </p>
      <div className="flex flex-wrap gap-4">
        <a
          href={whatsappLink('Hi SphereAlly, I would like to book a free demo class.')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary-foreground text-primary rounded-full font-semibold hover:scale-105 transition-transform duration-300"
        >
          Book on WhatsApp
        </a>
        <a
          href="/#contact"
          className="inline-flex items-center gap-2 px-6 py-3 border border-primary-foreground/40 rounded-full font-semibold hover:bg-primary-foreground/10 transition-colors duration-300"
        >
          Send an Enquiry
        </a>
      </div>
    </aside>
  );
}
