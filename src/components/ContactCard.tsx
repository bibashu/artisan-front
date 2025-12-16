import { Listing } from '@/types/listing';
import { Button } from '@/components/ui/button';
import { Phone, Mail, MessageCircle, User } from 'lucide-react';
import { toast } from 'sonner';

interface ContactCardProps {
  listing: Listing;
}

export const ContactCard = ({ listing }: ContactCardProps) => {
  const handleCall = () => {
    window.location.href = `tel:${listing.artisanPhone}`;
  };

  const handleEmail = () => {
    window.location.href = `mailto:${listing.artisanEmail}?subject=Demande concernant: ${listing.title}`;
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(`Bonjour ${listing.artisanName}, je vous contacte suite à votre annonce "${listing.title}" sur ArtisanHub.`);
    const phone = listing.artisanPhone.replace(/\s/g, '').replace('+', '');
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  const copyPhone = () => {
    navigator.clipboard.writeText(listing.artisanPhone);
    toast.success('Numéro copié dans le presse-papiers');
  };

  return (
    <div className="rounded-2xl bg-card border border-border/50 shadow-card p-6 sticky top-24">
      <div className="flex items-center gap-4 mb-6">
        <div className="flex h-14 w-14 items-center justify-center rounded-full gradient-hero shadow-soft">
          <User className="h-7 w-7 text-primary-foreground" />
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-foreground">
            {listing.artisanName}
          </h3>
          <p className="text-sm text-muted-foreground">{listing.location}</p>
        </div>
      </div>

      {listing.price && (
        <div className="mb-6 p-4 rounded-xl bg-primary/5 border border-primary/10">
          <p className="text-sm text-muted-foreground">Tarif</p>
          <p className="font-display text-2xl font-bold text-primary">{listing.price}</p>
        </div>
      )}

      <div className="space-y-3">
        <Button 
          variant="hero" 
          className="w-full" 
          size="lg"
          onClick={handleCall}
        >
          <Phone className="h-5 w-5" />
          Appeler
        </Button>
        
        <Button 
          variant="warm" 
          className="w-full" 
          size="lg"
          onClick={handleWhatsApp}
        >
          <MessageCircle className="h-5 w-5" />
          WhatsApp
        </Button>
        
        <Button 
          variant="outline" 
          className="w-full" 
          size="lg"
          onClick={handleEmail}
        >
          <Mail className="h-5 w-5" />
          Envoyer un email
        </Button>
      </div>

      <div className="mt-6 pt-6 border-t border-border/50">
        <button 
          onClick={copyPhone}
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          📱 {listing.artisanPhone}
        </button>
        <p className="text-sm text-muted-foreground mt-1">
          ✉️ {listing.artisanEmail}
        </p>
      </div>
    </div>
  );
};
