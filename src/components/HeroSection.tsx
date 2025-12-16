import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Search, ArrowRight, Sparkles } from 'lucide-react';

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary animate-fade-in">
            <Sparkles className="h-4 w-4" />
            <span>Trouvez l'artisan parfait près de chez vous</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl animate-slide-up">
            L'annuaire des{' '}
            <span className="text-gradient">artisans</span>
            <br />
            de talent
          </h1>

          {/* Subheadline */}
          <p className="mt-6 text-lg text-muted-foreground sm:text-xl max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '100ms' }}>
            Découvrez des artisans qualifiés, parcourez leurs créations en vidéo et audio, 
            et trouvez le professionnel idéal pour votre projet.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '200ms' }}>
            <Link to="/listings">
              <Button variant="hero" size="xl" className="w-full sm:w-auto">
                <Search className="h-5 w-5" />
                Explorer les annonces
              </Button>
            </Link>
            <Link to="/add-listing">
              <Button variant="outline" size="xl" className="w-full sm:w-auto group">
                Je suis artisan
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 animate-fade-in" style={{ animationDelay: '300ms' }}>
            <div>
              <p className="font-display text-3xl font-bold text-foreground">500+</p>
              <p className="mt-1 text-sm text-muted-foreground">Artisans inscrits</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-foreground">50+</p>
              <p className="mt-1 text-sm text-muted-foreground">Catégories</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-foreground">10k+</p>
              <p className="mt-1 text-sm text-muted-foreground">Projets réalisés</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
