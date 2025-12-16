import { CATEGORIES } from '@/types/listing';
import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';

interface CategoryFilterProps {
  selected: string | null;
  onSelect: (category: string | null) => void;
  orientation?: 'horizontal' | 'vertical';
  showCounts?: boolean;
  listings?: any[]; // Liste des annonces pour calculer les compteurs
}

export const CategoryFilter = ({ 
  selected, 
  onSelect, 
  orientation = 'horizontal',
  showCounts = false,
  listings = []
}: CategoryFilterProps) => {
  
  // Calculer les compteurs par catégorie si showCounts est activé
  const getCategoryCount = (category: string | null) => {
    if (!showCounts) return null;
    
    if (category === null) {
      return listings.length;
    }
    
    return listings.filter(listing => listing.category === category).length;
  };

  const allCount = getCategoryCount(null);

  return (
    <div className={cn(
      orientation === 'vertical' 
        ? "flex flex-col gap-2" 
        : "flex flex-wrap gap-2"
    )}>
      {/* Bouton "Toutes" */}
      <button
        onClick={() => onSelect(null)}
        className={cn(
          "flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300",
          selected === null
            ? "gradient-hero text-primary-foreground shadow-soft"
            : "bg-terracotta text-secondary-foreground hover:bg-secondary/80 hover:shadow-soft",
          orientation === 'vertical' ? "w-full text-left" : ""
        )}
      >
        <span>Toutes</span>
        <div className="flex items-center gap-2">
          {showCounts && allCount !== null && (
            <span className={cn(
              "text-xs px-2 py-1 rounded-full",
              selected === null 
                ? "bg-white/20" 
                : "bg-primary/10 text-primary"
            )}>
              {allCount}
            </span>
          )}
          {orientation === 'vertical' && selected === null && (
            <ChevronRight className="h-4 w-4" />
          )}
        </div>
      </button>
      
      {/* Boutons des catégories */}
      {CATEGORIES.map((category) => {
        const categoryCount = getCategoryCount(category);
        
        return (
          <button
            key={category}
            onClick={() => onSelect(category)}
            className={cn(
              "flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300",
              selected === category
                ? "gradient-hero text-primary-foreground shadow-soft"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:shadow-soft",
              orientation === 'vertical' ? "w-full text-left" : ""
            )}
          >
            <span>{category}</span>
            <div className="flex items-center gap-2">
              {showCounts && categoryCount !== null && categoryCount > 0 && (
                <span className={cn(
                  "text-xs px-2 py-1 rounded-full",
                  selected === category 
                    ? "bg-white/20" 
                    : "bg-primary/10 text-primary"
                )}>
                  {categoryCount}
                </span>
              )}
              {orientation === 'vertical' && selected === category && (
                <ChevronRight className="h-4 w-4" />
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
};