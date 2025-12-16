import { Link } from 'react-router-dom';
import { Listing } from '@/types/listing';
import { MapPin, Image, Video, Music, Eye, Heart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface ListingCardProps {
  listing: Listing;
  index?: number;
}

export const ListingCard = ({ listing, index = 0 }: ListingCardProps) => {
  const hasVideo = listing.media.some(m => m.type === 'video');
  const hasAudio = listing.media.some(m => m.type === 'audio');
  const hasImage = listing.media.some(m => m.type === 'image');
  const mainImage = listing.media.find(m => m.type === 'image')?.url;

  // Fonction pour gérer le like
  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault(); // Empêche la navigation
    e.stopPropagation(); // Empêche la propagation
    // TODO: Implémenter la logique de like
    console.log('Like listing:', listing.id);
  };

  return (
    <Link 
      to={`/listing/${listing.id}`}
      className="group block animate-slide-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <article className="flex items-center gap-4 overflow-hidden rounded-xl bg-card border border-border/50 shadow-soft hover:shadow-elevated transition-all duration-500 hover:bg-terracotta/5 p-4">
        {/* Image */}
        <div className="relative h-24 w-24 min-w-24 overflow-hidden rounded-lg bg-muted flex-shrink-0">
          {mainImage ? (
            <img
              src={mainImage}
              alt={listing.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <Image className="h-8 w-8 text-muted-foreground/50" />
            </div>
          )}
          
          {/* Media indicators */}
          <div className="absolute bottom-1 right-1 flex gap-1">
            {hasVideo && (
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-background/90 backdrop-blur-sm shadow-soft">
                <Video className="h-2.5 w-2.5 text-primary" />
              </div>
            )}
            {hasAudio && (
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-background/90 backdrop-blur-sm shadow-soft">
                <Music className="h-2.5 w-2.5 text-primary" />
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="secondary" className="text-xs">
                  {listing.category}
                </Badge>
                <h3 className="font-display font-semibold text-foreground truncate group-hover:text-terracotta transition-colors">
                  {listing.title}
                </h3>
              </div>
              
              <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                {listing.description}
              </p>
              
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  <span className="truncate">{listing.location}</span>
                </div>
                
                <span className="text-foreground/80 font-medium">
                  {listing.artisanName}
                </span>
              </div>
            </div>
            
            <div className="flex flex-col items-end gap-3 flex-shrink-0 pl-4">
              {listing.price && (
                <span className="font-semibold text-terracotta text-lg">
                  {listing.price}
                </span>
              )}
              
              {/* Boutons d'interaction */}
              <div className="flex items-center gap-4">
                {/* Nombre de vues */}
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Eye className="h-3.5 w-3.5" />
                  <span>{listing.views || 0}</span>
                </div>
                
                {/* Bouton Like */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 hover:bg-transparent"
                  onClick={handleLike}
                >
                  <div className="flex items-center gap-1.5">
                    <Heart 
                      className={`h-4 w-4 transition-colors ${
                        listing.isLiked 
                          ? 'fill-red-500 text-red-500' 
                          : 'text-muted-foreground group-hover:text-red-400'
                      }`}
                    />
                    <span className="text-xs text-muted-foreground">
                      {listing.likes || 0}
                    </span>
                  </div>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
};