import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CATEGORIES } from '@/types/listing';
import { toast } from 'sonner';
import { Upload, Image, Video, Music, X, Plus } from 'lucide-react';

interface MediaPreview {
  id: string;
  type: 'image' | 'video' | 'audio';
  file: File;
  preview: string;
}

const AddListingPage = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mediaFiles, setMediaFiles] = useState<MediaPreview[]>([]);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    artisanName: '',
    artisanPhone: '',
    artisanEmail: '',
    location: '',
    price: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCategoryChange = (value: string) => {
    setFormData((prev) => ({ ...prev, category: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      let type: 'image' | 'video' | 'audio' = 'image';
      if (file.type.startsWith('video/')) type = 'video';
      else if (file.type.startsWith('audio/')) type = 'audio';

      const preview = URL.createObjectURL(file);
      const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

      setMediaFiles((prev) => [...prev, { id, type, file, preview }]);
    });

    e.target.value = '';
  };

  const removeMedia = (id: string) => {
    setMediaFiles((prev) => {
      const item = prev.find((m) => m.id === id);
      if (item) URL.revokeObjectURL(item.preview);
      return prev.filter((m) => m.id !== id);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description || !formData.category || 
        !formData.artisanName || !formData.artisanPhone || !formData.artisanEmail || !formData.location) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    toast.success('Annonce publiée avec succès !');
    navigate('/listings');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-8 lg:py-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl">
            {/* Page Header */}
            <div className="mb-8 text-center">
              <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground">
                Publier une annonce
              </h1>
              <p className="mt-2 text-muted-foreground">
                Présentez votre savoir-faire à des milliers de clients potentiels
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Basic Info */}
              <div className="rounded-2xl bg-card border border-border/50 shadow-soft p-6 space-y-6">
                <h2 className="font-display text-xl font-semibold text-foreground">
                  Informations de l'annonce
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="title">Titre de l'annonce *</Label>
                    <Input
                      id="title"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      placeholder="Ex: Menuisier - Fabrication de meubles sur mesure"
                      className="mt-1.5"
                    />
                  </div>

                  <div>
                    <Label htmlFor="category">Catégorie *</Label>
                    <Select value={formData.category} onValueChange={handleCategoryChange}>
                      <SelectTrigger className="mt-1.5">
                        <SelectValue placeholder="Sélectionner une catégorie" />
                      </SelectTrigger>
                      <SelectContent>
                        {CATEGORIES.map((cat) => (
                          <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="description">Description *</Label>
                    <Textarea
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="Décrivez votre activité, vos compétences, vos réalisations..."
                      rows={5}
                      className="mt-1.5"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="location">Localisation *</Label>
                      <Input
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        placeholder="Ex: Paris, France"
                        className="mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="price">Tarif</Label>
                      <Input
                        id="price"
                        name="price"
                        value={formData.price}
                        onChange={handleInputChange}
                        placeholder="Ex: Sur devis, 50€/h"
                        className="mt-1.5"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Media Upload */}
              <div className="rounded-2xl bg-card border border-border/50 shadow-soft p-6 space-y-6">
                <h2 className="font-display text-xl font-semibold text-foreground">
                  Médias
                </h2>
                <p className="text-sm text-muted-foreground">
                  Ajoutez des photos, vidéos ou fichiers audio pour présenter votre travail
                </p>

                {/* Upload area */}
                <label className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-border rounded-xl cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-colors">
                  <Upload className="h-10 w-10 text-muted-foreground mb-3" />
                  <span className="text-sm font-medium text-foreground">
                    Cliquez pour ajouter des fichiers
                  </span>
                  <span className="text-xs text-muted-foreground mt-1">
                    Images, vidéos ou fichiers audio
                  </span>
                  <input
                    type="file"
                    accept="image/*,video/*,audio/*"
                    multiple
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                {/* Media previews */}
                {mediaFiles.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {mediaFiles.map((media) => (
                      <div key={media.id} className="relative group">
                        <div className="aspect-square rounded-xl overflow-hidden bg-muted">
                          {media.type === 'image' ? (
                            <img src={media.preview} alt="" className="w-full h-full object-cover" />
                          ) : media.type === 'video' ? (
                            <div className="w-full h-full flex items-center justify-center bg-secondary">
                              <Video className="h-8 w-8 text-primary" />
                            </div>
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-secondary">
                              <Music className="h-8 w-8 text-primary" />
                            </div>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeMedia(media.id)}
                          className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-destructive text-destructive-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Contact Info */}
              <div className="rounded-2xl bg-card border border-border/50 shadow-soft p-6 space-y-6">
                <h2 className="font-display text-xl font-semibold text-foreground">
                  Vos coordonnées
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="artisanName">Nom complet *</Label>
                    <Input
                      id="artisanName"
                      name="artisanName"
                      value={formData.artisanName}
                      onChange={handleInputChange}
                      placeholder="Votre nom"
                      className="mt-1.5"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="artisanPhone">Téléphone *</Label>
                      <Input
                        id="artisanPhone"
                        name="artisanPhone"
                        type="tel"
                        value={formData.artisanPhone}
                        onChange={handleInputChange}
                        placeholder="+33 6 12 34 56 78"
                        className="mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="artisanEmail">Email *</Label>
                      <Input
                        id="artisanEmail"
                        name="artisanEmail"
                        type="email"
                        value={formData.artisanEmail}
                        onChange={handleInputChange}
                        placeholder="email@exemple.com"
                        className="mt-1.5"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                variant="hero" 
                size="xl" 
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Publication en cours...' : 'Publier mon annonce'}
              </Button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AddListingPage;
