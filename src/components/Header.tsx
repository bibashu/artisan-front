import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Hammer, Plus, Search } from "lucide-react";

export const Header = () => {
  return (
    <header className="backdrop-blur-md sticky top-0 z-50 w-full border-b border-border/50 bg-background/10 b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-hero shadow-soft group-hover:shadow-card transition-all duration-300">
            <Hammer className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-semibold text-foreground">
            ArtisanHub
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link
            to="/"
            className="text-muted-foreground hover:text-foreground transition-colors font-medium"
          >
            Accueil
          </Link>
          <Link
            to="/listings"
            className="text-muted-foreground hover:text-foreground transition-colors font-medium"
          >
            Annonces
          </Link>
            <Link
            to="/forum"
            className="text-muted-foreground hover:text-foreground transition-colors font-medium"
          >
            Forum
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <Search className="h-5 w-5" />
          </Button>
          <Link to="/add-listing">
            <Button variant="hero" size="default" className="gap-2 bg-terracotta">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Publier une annonce</span>
              <span className="sm:hidden">Publier</span>
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};
