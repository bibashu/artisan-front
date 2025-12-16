import { useState } from 'react';
import { Media } from '@/types/listing';
import { Play, Music, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface MediaGalleryProps {
  media: Media[];
}

export const MediaGallery = ({ media }: MediaGalleryProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeMedia = media[activeIndex];

  const goToPrevious = () => {
    setActiveIndex((prev) => (prev === 0 ? media.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev === media.length - 1 ? 0 : prev + 1));
  };

  const renderMedia = (item: Media, isMain = false) => {
    switch (item.type) {
      case 'image':
        return (
          <img
            src={item.url}
            alt="Media"
            className={cn(
              "w-full h-full object-cover",
              isMain && "cursor-pointer"
            )}
            onClick={() => isMain && setLightboxOpen(true)}
          />
        );
      case 'video':
        return (
          <div className="relative w-full h-full bg-espresso/10">
            <video
              src={item.url}
              controls={isMain}
              className="w-full h-full object-cover"
              poster={item.thumbnail}
            />
            {!isMain && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/90 text-primary-foreground">
                  <Play className="h-5 w-5 ml-0.5" />
                </div>
              </div>
            )}
          </div>
        );
      case 'audio':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex flex-col items-center justify-center p-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-full gradient-hero shadow-card mb-4">
              <Music className="h-8 w-8 text-primary-foreground" />
            </div>
            {isMain && (
              <audio src={item.url} controls className="w-full max-w-md" />
            )}
          </div>
        );
      default:
        return null;
    }
  };

  if (media.length === 0) {
    return (
      <div className="aspect-video bg-muted rounded-2xl flex items-center justify-center">
        <p className="text-muted-foreground">Aucun média</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Main media */}
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-muted shadow-card">
        {renderMedia(activeMedia, true)}
        
        {/* Navigation arrows */}
        {media.length > 1 && (
          <>
            <Button
              variant="secondary"
              size="icon"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-sm shadow-soft hover:bg-background"
              onClick={goToPrevious}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-sm shadow-soft hover:bg-background"
              onClick={goToNext}
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {media.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {media.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "relative flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden transition-all duration-300",
                index === activeIndex
                  ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
                  : "opacity-70 hover:opacity-100"
              )}
            >
              {item.type === 'image' ? (
                <img src={item.url} alt="" className="w-full h-full object-cover" />
              ) : item.type === 'video' ? (
                <div className="w-full h-full bg-muted flex items-center justify-center">
                  <Play className="h-6 w-6 text-primary" />
                </div>
              ) : (
                <div className="w-full h-full bg-muted flex items-center justify-center">
                  <Music className="h-6 w-6 text-primary" />
                </div>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightboxOpen && activeMedia.type === 'image' && (
        <div 
          className="fixed inset-0 z-50 bg-espresso/95 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-primary-foreground hover:bg-primary-foreground/10"
            onClick={() => setLightboxOpen(false)}
          >
            <X className="h-6 w-6" />
          </Button>
          <img
            src={activeMedia.url}
            alt=""
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};
