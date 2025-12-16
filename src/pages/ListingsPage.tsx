import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ListingCard } from "@/components/ListingCard";
import { CategoryFilter } from "@/components/CategoryFilter";
import { mockListings } from "@/data/mockListings";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const ListingsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredListings = mockListings.filter((listing) => {
    const matchesCategory =
      !selectedCategory || listing.category === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.artisanName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8 lg:py-12">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground">
              Toutes les annonces
            </h1>
            <p className="mt-2 text-muted-foreground">
              {filteredListings.length} annonce
              {filteredListings.length > 1 ? "s" : ""} disponible
              {filteredListings.length > 1 ? "s" : ""}
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Sidebar des catégories - Version desktop */}
            <aside className="lg:w-1/4 xl:w-1/5 hidden lg:block">
              <div className="sticky top-24 space-y-6">
                {/* Search Bar dans la sidebar */}
                <div className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Rechercher..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-12 h-12 text-base rounded-xl border-border/50 bg-card shadow-soft focus:shadow-card"
                    />
                  </div>
                </div>

                {/* Filtres par catégorie */}
                <div className="rounded-xl bg-card border border-border/50 shadow-soft p-5">
                  <h3 className="font-display font-semibold text-lg text-foreground mb-4">
                    Catégories
                  </h3>
                  <CategoryFilter
                    selected={selectedCategory}
                    onSelect={setSelectedCategory}
                    orientation="vertical"
                  />
                </div>

                {/* Statistiques */}
                <div className="rounded-xl bg-card border border-border/50 shadow-soft p-5">
                  <h3 className="font-display font-semibold text-lg text-foreground mb-4">
                    Statistiques
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Total des annonces
                      </span>
                      <span className="font-semibold">
                        {filteredListings.length}
                      </span>
                    </div>
                    {/* Ajoutez d'autres statistiques si besoin */}
                  </div>
                </div>
              </div>
            </aside>

            {/* Contenu principal */}
            <div className="flex-1">
              {/* Search Bar mobile */}
              <div className="relative mb-6 lg:hidden">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Rechercher par nom, catégorie, lieu..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 text-base rounded-xl border-border/50 bg-card shadow-soft focus:shadow-card"
                />
              </div>

              {/* Category Filter mobile */}
              <div className="mb-6 lg:hidden">
                <div className="rounded-xl bg-card border border-border/50 shadow-soft p-4">
                  <h3 className="font-display font-semibold text-foreground mb-3">
                    Catégories
                  </h3>
                  <CategoryFilter
                    selected={selectedCategory}
                    onSelect={setSelectedCategory}
                    orientation="horizontal"
                  />
                </div>
              </div>

              {/* Liste des annonces */}
              <div className="space-y-3">
                {filteredListings.map((listing, index) => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    index={index}
                  />
                ))}
              </div>

              {filteredListings.length === 0 && (
                <div className="text-center py-16 rounded-xl bg-card border border-border/50 shadow-soft">
                  <div className="max-w-md mx-auto">
                    <p className="text-muted-foreground text-lg">
                      Aucune annonce trouvée
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Essayez de modifier vos critères de recherche
                    </p>
                    <Button
                      variant="outline"
                      className="mt-4"
                      onClick={() => {
                        setSearchQuery("");
                        setSelectedCategory("Toutes");
                      }}
                    >
                      Réinitialiser les filtres
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ListingsPage;
