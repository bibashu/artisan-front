import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Search, ArrowRight, Sparkles, Star, CheckCircle } from 'lucide-react';
import img1 from '@/assets/img1.png';
import { useEffect, useState } from 'react';

export const HeroSection = () => {
  const [mounted, setMounted] = useState(false);
  const [textRevealed, setTextRevealed] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => setTextRevealed(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden py-12 md:py-20 lg:py-28">
      {/* Background avec effet de profondeur */}
      <div className="absolute inset-0 -z-20">
        <div className="absolute inset-0 bg-gradient-to-br from-bleuProfond via-background/95 to-primary/5" />
        <img
          src={img1}
          alt="Artisan au travail"
          className="h-full w-full object-cover object-center lg:object-[center_30%] opacity-30"
        />
        {/* Effets de lumière */}
        {/* <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-bleuProfond/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-bleuProfond/5 blur-3xl" /> */}
      </div>

      {/* Pattern décoratif subtil */}
      <div className="absolute inset-0 -z-10 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Colonne gauche - Contenu */}
          <div className="max-w-xl">
            {/* Badge premium */}
            <div 
              className={`mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary backdrop-blur-sm transition-all duration-700 ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
              }`}
              style={{ transitionDelay: '100ms' }}
            >
              <div className="flex items-center gap-1">
                <Star className="h-3 w-3 fill-primary" />
                <Star className="h-3 w-3 fill-primary" />
                <Star className="h-3 w-3 fill-primary" />
              </div>
              <span>Plateforme certifiée</span>
              <CheckCircle className="h-3 w-3" />
            </div>

            {/* Titre principal */}
            <h1 className="font-display text-4xl font-bold tracking-tight text-terracotta sm:text-5xl lg:text-6xl xl:text-7xl">
              <span className={`block overflow-hidden ${textRevealed ? 'animate-text-reveal' : ''}`}>
                <span className="block" style={{ animationDelay: '200ms' }}>
                  Des artisans d'excellence,
                </span>
              </span>
              <span className={`block overflow-hidden ${textRevealed ? 'animate-text-reveal' : ''}`}>
                <span className="block" style={{ animationDelay: '350ms' }}>
                  <span className="relative">
                    <span className="text-bleuProfond bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary/80 to-accent">
                      pour vos projets d'exception
                    </span>
                    <Sparkles className="absolute -top-2 -right-6 h-6 w-6 text-primary/50" />
                  </span>
                </span>
              </span>
            </h1>

            {/* Description */}
            <div 
              className={`mt-6 transition-all duration-1000 ${
                textRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: '500ms' }}
            >
              <p className="text-lg text-grisFonce leading-relaxed">
                Trouvez l'artisan parfait grâce à notre plateforme innovante. 
                Découvrez leur savoir-faire en vidéo, évaluez leur expertise 
                et réalisez vos projets en toute confiance.
              </p>
            </div>

            {/* Points clés */}
            <div 
              className={`mt-8 space-y-3 transition-all duration-1000 ${
                textRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: '600ms' }}
            >
              {[
                '✓ Artisans vérifiés et notés',
                '✓ Vidéos et démos en ligne',
                '✓ Devis personnalisés gratuits',
                '✓ Support dédié 7j/7'
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span className="text-sm text-grisFonce">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div 
              className={`mt-10 flex flex-col sm:flex-row items-start gap-4 transition-all duration-1000 ${
                textRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: '700ms' }}
            >
              <Link to="/listings" className="w-full sm:w-auto group">
                <Button 
                  variant="default" 
                  size="xl" 
                  className="w-full sm:w-auto bg-terracotta hover:bg-beigeClair/90 text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:scale-[1.02]"
                >
                  <Search className="h-5 w-5 mr-2" />
                  Trouver un artisan
                  <ArrowRight className="h-5 w-5 ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/add-listing" className="w-full sm:w-auto">
                <Button 
                  variant="outline" 
                  size="xl" 
                  className="w-full sm:w-auto border-2 hover:border-terracotta/50 hover:bg-terracotta/5 transition-all duration-300 hover:scale-[1.02]"
                >
                  Proposer mes services
                </Button>
              </Link>
            </div>
          </div>

          {/* Colonne droite - Stats et image */}
          <div className="relative">
            {/* Carte de stats flottante */}
            <div 
              className={`relative backdrop-blur-2xl bg-bleuProfond/10 border border-white/10 rounded-2xl p-6 lg:p-8 shadow-2xl transition-all duration-1000 ${
                textRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: '900ms' }}
            >
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: '500+', label: 'Artisans experts', sublabel: 'Certifiés' },
                  { value: '4.9/5', label: 'Satisfaction', sublabel: 'Clients' },
                  { value: '24h', label: 'Réponse moyenne', sublabel: 'Rapidité' },
                  { value: '10k+', label: 'Projets', sublabel: 'Réalisés' }
                ].map((stat, index) => (
                  <div 
                    key={stat.label}
                    className="text-center p-4 rounded-xl bg-[#E6850E]/5 hover:bg-white/10 transition-colors duration-300"
                    style={{ transitionDelay: `${1000 + (index * 100)}ms` }}
                  >
                    <p className="font-display text-2xl lg:text-3xl font-bold text-white">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {stat.label}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {stat.sublabel}
                    </p>
                  </div>
                ))}
              </div>
              
              {/* Témoignage */}
             
            </div>

            {/* Element décoratif */}
            <div className="absolute -top-6 -right-6 h-32 w-32 rounded-full bg-primary/10 blur-2xl -z-10" />
            <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-full bg-accent/10 blur-2xl -z-10" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div 
        className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 ${
          textRevealed ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transitionDelay: '1200ms' }}
      >
        <div className="animate-bounce flex flex-col items-center">
          <span className="text-xs text-muted-foreground mb-2">Découvrir</span>
          <div className="h-6 w-px bg-gradient-to-b from-primary to-transparent" />
        </div>
      </div>
    </section>
  );
};