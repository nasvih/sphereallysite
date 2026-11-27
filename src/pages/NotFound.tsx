import logo from '@/assets/logo.webp';
import { Seo } from '@/components/Seo';

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-6">
      <Seo
        title="Page not found | SphereAlly"
        description="The page you are looking for does not exist."
        path="/404"
        noindex
      />
      <img src={logo} alt="SphereAlly" width={80} height={80} className="w-20 h-20 mb-8 opacity-50" />
      <h1 className="text-8xl font-bold text-primary mb-4">404</h1>
      <p className="text-xl text-muted-foreground mb-8">Page not found</p>
      <a 
        href="/" 
        className="px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-sphere-navy-dark transition-all duration-300"
      >
        Return Home
      </a>
    </div>
  );
};

export default NotFound;
