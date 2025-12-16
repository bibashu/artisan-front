import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { ListingCard } from "@/components/ListingCard";
import { CategoryFilter } from "@/components/CategoryFilter";
import { mockListings } from "@/data/mockListings";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import TitreSection from "@/components/TitreSection";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredListings = selectedCategory
    ? mockListings.filter((listing) => listing.category === selectedCategory)
    : mockListings;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <HeroSection />

        {/* Featured Listings Section */}
        <section className="py-16 lg:py-20 container">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
              <TitreSection
                sousTitre="Nos annonces"
                titre="Annonces récentes"
                description="Découvrez les dernières annonces d'artisans"
                align="right"
                delai={0.5}
                couleur="#D96C4C"
              />
            </div>
            <Link to="/listings">
              <Button variant="ghost" className="group">
                Voir toutes les annonces
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            {/* Category Filter */}
            <div className="mb-8">
              <CategoryFilter
                selected={selectedCategory}
                onSelect={setSelectedCategory}
              />
            </div>

            {/* Listings Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
              {filteredListings.slice(0, 6).map((listing, index) => (
                <ListingCard key={listing.id} listing={listing} index={index} />
              ))}
            </div>

            {filteredListings.length === 0 && (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg">
                  Aucune annonce trouvée dans cette catégorie
                </p>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24 bg-card/50">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground">
                Vous êtes artisan ?
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Rejoignez notre communauté et mettez en valeur votre
                savoir-faire auprès de milliers de clients potentiels.
              </p>
              <div className="mt-8">
                <Link to="/add-listing">
                  <Button variant="hero" size="xl">
                    Créer mon annonce gratuitement
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
