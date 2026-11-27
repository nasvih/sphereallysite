import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { CoursesSection } from '@/components/CoursesSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { CareersSection } from '@/components/CareersSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { Seo } from '@/components/Seo';

const Index = () => {
  return (
    <main className="min-h-screen">
      <Seo
        title="SphereAlly | One-to-One Online Tuition for Classes 1-12, NEET & JEE"
        description="SphereAlly is a premium online academy offering one-to-one and group tuition for Classes 1-12 (CBSE, ICSE, Kerala State), NEET, JEE, KEAM and Olympiads, in English and Malayalam. Book a free demo class."
        path="/"
      />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <CoursesSection />
      <TestimonialsSection />
      <CareersSection />
      <ContactSection />
      <Footer />
    </main>
  );
};

export default Index;
