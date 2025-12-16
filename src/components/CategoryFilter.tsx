import { CATEGORIES } from '@/types/listing';
import { cn } from '@/lib/utils';

interface CategoryFilterProps {
  selected: string | null;
  onSelect: (category: string | null) => void;
}

export const CategoryFilter = ({ selected, onSelect }: CategoryFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect(null)}
        className={cn(
          "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
          selected === null
            ? "gradient-hero text-primary-foreground shadow-soft"
            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
        )}
      >
        Toutes
      </button>
      {CATEGORIES.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={cn(
            "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
            selected === category
              ? "gradient-hero text-primary-foreground shadow-soft"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
};
