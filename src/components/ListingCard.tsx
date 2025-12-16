import { Link } from 'react-router-dom';
import { Listing } from '@/types/listing';
import { MapPin, Image, Video, Music } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface ListingCardProps {
  listing: Listing;
  index?: number;
}

export const ListingCard = ({ listing, index = 0 }: ListingCardProps) => {
  const hasVideo = listing.media.some(m => m.type === 'video');
  const hasAudio = listing.media.some(m => m.type === 'audio');
  const hasImage = listing.media.some(m => m.type === 'image');
  const mainImage = listing.media.find(m => m.type === 'image')?.url;

  return (
    <Link 
      to={`/listing/${listing.id}`}
      className="group block animate-slide-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <article className="overflow-hidden rounded-2xl bg-card border border-border/50 shadow-soft hover:shadow-elevated transition-all duration-500 hover:-translate-y-1">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          {mainImage ? (
            <img
              src={mainImage}
              alt={listing.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <Image className="h-12 w-12 text-muted-foreground/50" />
            </div>
          )}
          
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Category badge */}
          <Badge className="absolute top-3 left-3 bg-background/90 text-foreground backdrop-blur-sm border-0 shadow-soft">
            {listing.category}
          </Badge>
          
          {/* Media indicators */}
          <div className="absolute top-3 right-3 flex gap-1.5">
            {hasVideo && (
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-background/90 backdrop-blur-sm shadow-soft">
                <Video className="h-3.5 w-3.5 text-primary" />
              </div>
            )}
            {hasAudio && (
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-background/90 backdrop-blur-sm shadow-soft">
                <Music className="h-3.5 w-3.5 text-primary" />
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-display text-lg font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
            {listing.title}
          </h3>
          
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
            {listing.description}
          </p>
          
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{listing.location}</span>
            </div>
            
            {listing.price && (
              <span className="font-semibold text-primary">
                {listing.price}
              </span>
            )}
          </div>
          
          <div className="mt-3 pt-3 border-t border-border/50">
            <p className="text-sm font-medium text-foreground">
              {listing.artisanName}
            </p>
          </div>
        </div>
      </article>
    </Link>
  );
};
