import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleries = {
    all: Array.from({ length: 14 }, (_, i) => ({
      src: `/Image/Queen_paris_Assets/Galerie/Galerie-${i + 1}.jpg`,
      alt: `Réalisation ${i + 1}`,
      category: "all",
    })),
    extensions: [1, 2, 3, 4, 5].map((i) => ({
      src: `/Image/Queen_paris_Assets/Galerie/Galerie-${i}.jpg`,
      alt: `Extensions ${i}`,
      category: "extensions",
    })),
    nailart: [6, 7, 8, 9, 10].map((i) => ({
      src: `/Image/Queen_paris_Assets/Galerie/Galerie-${i}.jpg`,
      alt: `Nail Art ${i}`,
      category: "nailart",
    })),
    soins: [11, 12, 13, 14].map((i) => ({
      src: `/Image/Queen_paris_Assets/Galerie/Galerie-${i}.jpg`,
      alt: `Soins ${i}`,
      category: "soins",
    })),
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/40" />
        <img
          src="/Image/Queen_paris_Assets/Galerie/Galerie-1.jpg"
          alt="Galerie Queen Paris"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">Notre Galerie</h1>
          <p className="text-xl text-foreground/90">Découvrez nos plus belles créations</p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Portfolio de Nos Réalisations</h2>
            <p className="text-muted-foreground text-lg">
              Plus de 50 créations pour vous inspirer
            </p>
          </div>

          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid grid-cols-2 md:grid-cols-4 w-full max-w-2xl mx-auto mb-8">
              <TabsTrigger value="all">Toutes</TabsTrigger>
              <TabsTrigger value="extensions">Extensions</TabsTrigger>
              <TabsTrigger value="nailart">Nail Art</TabsTrigger>
              <TabsTrigger value="soins">Soins</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-8">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {galleries.all.map((image, idx) => (
                  <div
                    key={idx}
                    className="aspect-square overflow-hidden rounded-lg cursor-pointer hover:opacity-90 transition-opacity shadow-md"
                    onClick={() => setSelectedImage(image.src)}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="extensions" className="mt-8">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {galleries.extensions.map((image, idx) => (
                  <div
                    key={idx}
                    className="aspect-square overflow-hidden rounded-lg cursor-pointer hover:opacity-90 transition-opacity shadow-md"
                    onClick={() => setSelectedImage(image.src)}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="nailart" className="mt-8">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {galleries.nailart.map((image, idx) => (
                  <div
                    key={idx}
                    className="aspect-square overflow-hidden rounded-lg cursor-pointer hover:opacity-90 transition-opacity shadow-md"
                    onClick={() => setSelectedImage(image.src)}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="soins" className="mt-8">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {galleries.soins.map((image, idx) => (
                  <div
                    key={idx}
                    className="aspect-square overflow-hidden rounded-lg cursor-pointer hover:opacity-90 transition-opacity shadow-md"
                    onClick={() => setSelectedImage(image.src)}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Inspiration Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Inspirations du Mois</h2>
            <p className="text-muted-foreground">Nos looks tendances pour cette saison</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="aspect-square rounded-lg overflow-hidden shadow-lg">
                <img
                  src="/Image/Queen_paris_Assets/Presentation/Presentation-10.png"
                  alt="French Manucure Élégante"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-center">French Élégante</h3>
            </div>
            <div className="space-y-4">
              <div className="aspect-square rounded-lg overflow-hidden shadow-lg">
                <img
                  src="/Image/Queen_paris_Assets/Presentation/Presentation-11.png"
                  alt="Baby Boomer Dégradé"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-center">Baby Boomer</h3>
            </div>
            <div className="space-y-4">
              <div className="aspect-square rounded-lg overflow-hidden shadow-lg">
                <img
                  src="/Image/Queen_paris_Assets/Presentation/Presentation-12.png"
                  alt="Nail Art Créatif"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-center">Nail Art Créatif</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl">
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Image agrandie"
              className="w-full h-auto rounded-lg"
            />
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default Gallery;
