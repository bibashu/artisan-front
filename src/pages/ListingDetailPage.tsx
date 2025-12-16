import { useParams, Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MediaGallery } from '@/components/MediaGallery';
import { ContactCard } from '@/components/ContactCard';
import { mockListings } from '@/data/mockListings';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, MapPin, Calendar, Share2 } from 'lucide-react';
import { toast } from 'sonner';

const ListingDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const listing = mockListings.find((l) => l.id === id);

  if (!listing) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-display text-2xl font-bold text-foreground">
              Annonce non trouvée
            </h1>
            <p className="mt-2 text-muted-foreground">
              Cette annonce n'existe pas ou a été supprimée
            </p>
            <Link to="/listings">
              <Button variant="outline" className="mt-6">
                <ArrowLeft className="h-4 w-4" />
                Retour aux annonces
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleShare = async () => {
    try {
      await navigator.share({
        title: listing.title,
        text: listing.description,
        url: window.location.href,
      });
    } catch {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Lien copié dans le presse-papiers');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-8 lg:py-12">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Link to="/listings" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6">
            <ArrowLeft className="h-4 w-4" />
            Retour aux annonces
          </Link>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Media Gallery */}
              <MediaGallery media={listing.media} />

              {/* Listing Info */}
              <div className="space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <Badge className="mb-3">{listing.category}</Badge>
                    <h1 className="font-display text-2xl lg:text-3xl font-bold text-foreground">
                      {listing.title}
                    </h1>
                  </div>
                  <Button variant="ghost" size="icon" onClick={handleShare}>
                    <Share2 className="h-5 w-5" />
                  </Button>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" />
                    <span>{listing.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    <span>Publié le {listing.createdAt.toLocaleDateString('fr-FR', { 
                      day: 'numeric', 
                      month: 'long', 
                      year: 'numeric' 
                    })}</span>
                  </div>
                </div>

                <div className="pt-6 border-t border-border/50">
                  <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                    Description
                  </h2>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {listing.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Sidebar - Contact Card */}
            <div className="lg:col-span-1">
              <ContactCard listing={listing} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ListingDetailPage;
