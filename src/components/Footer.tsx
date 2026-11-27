import logo from '@/assets/logo.webp';

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Course pages (kept compact so the footer stays light) */}
      <nav aria-label="Courses" className="container-wide pt-8 pb-2">
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-primary-foreground/60">
          {[
            ['Classes 1-5', '/online-tuition-class-1-to-5'],
            ['Classes 6-10', '/online-tuition-class-6-to-10'],
            ['Class 11 & 12', '/online-tuition-class-11-12'],
            ['Maths Tuition', '/online-maths-tuition'],
            ['Science Tuition', '/online-science-tuition'],
            ['NEET, JEE & KEAM', '/neet-jee-keam-online-coaching'],
            ['Online Tuition Kerala', '/online-tuition-kerala'],
          ].map(([label, href]) => (
            <li key={href}>
              <a href={href} className="hover:text-primary-foreground transition-colors">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom Bar */}
      <div className="container-wide py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <img src={logo} alt="" aria-hidden="true" width={32} height={32} loading="lazy" className="h-8 w-auto brightness-0 invert" />
            <span className="text-lg font-semibold">SphereAlly</span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 text-sm text-primary-foreground/80">
            {['Home', 'About', 'Courses', 'Testimonials', 'Careers', 'Blog', 'Contact'].map((link) => (
              <a
                key={link}
                href={link === 'Blog' ? '/blog' : `/#${link.toLowerCase()}`}
                className="hover:text-primary-foreground transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
          
          <p className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} SphereAlly
          </p>
        </div>
      </div>
    </footer>
  );
}
